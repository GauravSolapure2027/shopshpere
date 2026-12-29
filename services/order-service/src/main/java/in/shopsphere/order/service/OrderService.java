package in.shopsphere.order.service;

import in.shopsphere.order.dto.*;
import in.shopsphere.order.entity.Order;
import in.shopsphere.order.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Qualifier;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.math.BigDecimal;
import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final RestClient userRestClient;
    private final RestClient productRestClient;
    private final RestClient paymentRestClient;

    public OrderService(
            OrderRepository orderRepository,
            @Qualifier("userRestClient")
            RestClient userRestClient,
            @Qualifier("productRestClient")
            RestClient productRestClient,
            @Qualifier("paymentRestClient")
            RestClient paymentRestClient) {

        this.orderRepository = orderRepository;
        this.userRestClient = userRestClient;
        this.productRestClient = productRestClient;
        this.paymentRestClient = paymentRestClient;
    }

    @Transactional
    public OrderResponse createOrder(CreateOrderRequest request) {

        // 1. Validate customer
        userRestClient.get()
                .uri("/api/users/{id}", request.customerId())
                .retrieve()
                .toBodilessEntity();

        // 2. Fetch product
        ProductResponse product = productRestClient.get()
                .uri("/api/products/{id}", request.productId())
                .retrieve()
                .body(ProductResponse.class);

        if (product == null) {
            throw new RuntimeException("Product not found");
        }

        // 3. Validate product
        if (product.active() == null || !product.active()) {
            throw new RuntimeException("Product is not available");
        }

        if (product.stock() == null ||
                product.stock() < request.quantity()) {
            throw new RuntimeException("Insufficient product stock");
        }

        // 4. Calculate total amount
        BigDecimal totalAmount = product.price()
                .multiply(BigDecimal.valueOf(request.quantity()));

        String method = request.paymentMethod().toUpperCase();

        if (!List.of("COD", "UPI", "CARD", "NET_BANKING")
                .contains(method)) {
            throw new IllegalArgumentException("Invalid payment method");
        }

        // 5. Save order
        String initialStatus = method.equals("COD")
                ? "PENDING_PAYMENT"
                : "PENDING_PAYMENT";

        Order order = new Order(
                request.customerId(),
                request.productId(),
                request.quantity(),
                totalAmount,
                initialStatus,
                method
        );

        order = orderRepository.save(order);

        // 6. Initiate payment
        if (method.equals("COD")) {

            PaymentResponse payment = paymentRestClient.post()
                    .uri("/api/payments")
                    .body(new PaymentRequest(
                            order.getId(),
                            totalAmount,
                            "COD"
                    ))
                    .retrieve()
                    .body(PaymentResponse.class);

            if (payment == null) {
                throw new RuntimeException("Payment service returned no response");
            }

            order.setStatus("CONFIRMED");

        } else {

            PaymentResponse payment = paymentRestClient.post()
                    .uri("/api/payments/razorpay/orders")
                    .body(new PaymentRequest(
                            order.getId(),
                            totalAmount,
                            method
                    ))
                    .retrieve()
                    .body(PaymentResponse.class);

            if (payment == null) {
                throw new RuntimeException("Payment service returned no response");
            }

            order.setRazorpayOrderId(payment.razorpayOrderId());
            order.setStatus("PENDING_PAYMENT");
        }

        return mapToResponse(orderRepository.save(order));
    }

    public List<OrderResponse> getAllOrders() {
        return orderRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public OrderResponse getOrderById(Long id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Order not found: " + id));

        return mapToResponse(order);
    }

    public List<OrderResponse> getOrdersByCustomer(Long customerId) {
        return orderRepository.findByCustomerId(customerId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Transactional
    public OrderResponse verifyPayment(
            Long orderId,
            VerifyPaymentRequest request) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                        new RuntimeException("Order not found: " + orderId));

        if (order.getRazorpayOrderId() == null ||
                !order.getRazorpayOrderId()
                        .equals(request.razorpayOrderId())) {
            throw new IllegalArgumentException(
                    "Razorpay order does not match this order");
        }

        PaymentResponse payment = paymentRestClient.post()
                .uri("/api/payments/razorpay/verify")
                .body(request)
                .retrieve()
                .body(PaymentResponse.class);

        if (payment == null || !"CAPTURED".equals(payment.status())) {
            order.setStatus("PAYMENT_FAILED");
        } else {
            order.setStatus("CONFIRMED");
        }

        return mapToResponse(orderRepository.save(order));
    }

    private OrderResponse mapToResponse(Order order) {
        return new OrderResponse(
                order.getId(),
                order.getCustomerId(),
                order.getProductId(),
                order.getQuantity(),
                order.getTotalAmount(),
                order.getStatus(),
                order.getPaymentMethod(),
                order.getRazorpayOrderId(),
                order.getCreatedAt()
        );
    }

}

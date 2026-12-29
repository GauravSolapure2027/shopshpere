package in.shopsphere.order.controller;

import in.shopsphere.order.dto.CreateOrderRequest;
import in.shopsphere.order.dto.OrderResponse;
import in.shopsphere.order.dto.VerifyPaymentRequest;
import in.shopsphere.order.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // Create order
    @PostMapping
    public ResponseEntity<OrderResponse> createOrder(
            @Valid @RequestBody CreateOrderRequest request) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(orderService.createOrder(request));
    }

    // Get all orders
    @GetMapping
    public ResponseEntity<List<OrderResponse>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }

    // Get order by ID
    @GetMapping("/{id}")
    public ResponseEntity<OrderResponse> getOrderById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                orderService.getOrderById(id));
    }

    // Get customer orders
    @GetMapping("/customer/{customerId}")
    public ResponseEntity<List<OrderResponse>> getOrdersByCustomer(
            @PathVariable Long customerId) {

        return ResponseEntity.ok(
                orderService.getOrdersByCustomer(customerId));
    }

    // Verify Razorpay payment
    @PostMapping("/{orderId}/payment/verify")
    public ResponseEntity<OrderResponse> verifyPayment(
            @PathVariable Long orderId,
            @RequestBody VerifyPaymentRequest request) {

        return ResponseEntity.ok(
                orderService.verifyPayment(orderId, request));
    }
}

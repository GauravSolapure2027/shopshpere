package in.shopsphere.payment.service;

import in.shopsphere.payment.dto.PaymentRequest;
import in.shopsphere.payment.dto.PaymentResponse;
import in.shopsphere.payment.dto.RazorpayOrderResponse;
import in.shopsphere.payment.dto.VerifyPaymentRequest;
import in.shopsphere.payment.entity.Payment;
import in.shopsphere.payment.repository.PaymentRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final RazorpayService razorpayService;

    public PaymentService(
            PaymentRepository paymentRepository,
            RazorpayService razorpayService) {

        this.paymentRepository = paymentRepository;
        this.razorpayService = razorpayService;
    }

    // COD payment
    @Transactional
    public PaymentResponse createCodPayment(
            PaymentRequest request) {

        if (!"COD".equalsIgnoreCase(request.paymentMethod())) {
            throw new IllegalArgumentException(
                    "This endpoint supports COD only");
        }

        Payment payment = new Payment(
                request.orderId(),
                request.amount(),
                "COD",
                "PENDING_COLLECTION"
        );

        return mapToResponse(
                paymentRepository.save(payment));
    }

    // Create Razorpay order
    @Transactional
    public PaymentResponse createRazorpayOrder(
            PaymentRequest request) {

        if (!List.of("UPI", "CARD", "NET_BANKING")
                .contains(request.paymentMethod().toUpperCase())) {
            throw new IllegalArgumentException(
                    "Unsupported Razorpay payment method");
        }

        RazorpayOrderResponse razorpayOrder =
                razorpayService.createOrder(
                        request.orderId(),
                        request.amount()
                );

        Payment payment = new Payment(
                request.orderId(),
                request.amount(),
                "RAZORPAY",
                "PENDING"
        );

        payment.setRazorpayOrderId(razorpayOrder.id());

        return mapToResponse(
                paymentRepository.save(payment));
    }

    // Verify Razorpay payment
    @Transactional
    public PaymentResponse verifyPayment(
            VerifyPaymentRequest request) {

        Payment payment = paymentRepository
                .findByRazorpayOrderId(request.razorpayOrderId())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Payment record not found"));

        if (!razorpayService.verifySignature(
                request.razorpayOrderId(),
                request.razorpayPaymentId(),
                request.razorpaySignature())) {

            payment.setStatus("FAILED");

            paymentRepository.save(payment);

            throw new IllegalArgumentException(
                    "Invalid Razorpay payment signature");
        }

        payment.setRazorpayPaymentId(
                request.razorpayPaymentId());

        payment.setStatus("CAPTURED");

        return mapToResponse(
                paymentRepository.save(payment));
    }

    public List<PaymentResponse> getAllPayments() {
        return paymentRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public PaymentResponse getPaymentById(Long id) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Payment not found"));

        return mapToResponse(payment);
    }

    private PaymentResponse mapToResponse(Payment payment) {
        return new PaymentResponse(
                payment.getId(),
                payment.getOrderId(),
                payment.getAmount(),
                payment.getPaymentMethod(),
                payment.getStatus(),
                payment.getRazorpayOrderId(),
                payment.getRazorpayPaymentId(),
                payment.getCreatedAt()
        );
    }
}

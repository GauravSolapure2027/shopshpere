package in.shopsphere.payment.dto;

import java.math.BigDecimal;
import java.time.Instant;

public record PaymentResponse(

        Long id,
        Long orderId,
        BigDecimal amount,
        String paymentMethod,
        String status,
        String razorpayOrderId,
        String razorpayPaymentId,
        Instant createdAt

) {
}

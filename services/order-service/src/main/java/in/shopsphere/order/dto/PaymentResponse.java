package in.shopsphere.order.dto;

import java.math.BigDecimal;

public record PaymentResponse(

        Long id,
        Long orderId,
        BigDecimal amount,
        String paymentMethod,
        String status,
        String razorpayOrderId

) {
}

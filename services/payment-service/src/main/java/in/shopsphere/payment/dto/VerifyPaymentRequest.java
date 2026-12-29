package in.shopsphere.payment.dto;

public record VerifyPaymentRequest(

        String razorpayOrderId,
        String razorpayPaymentId,
        String razorpaySignature

) {
}

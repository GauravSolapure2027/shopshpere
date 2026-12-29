package in.shopsphere.order.dto;

public record VerifyPaymentRequest(

        String razorpayOrderId,
        String razorpayPaymentId,
        String razorpaySignature

) {
}

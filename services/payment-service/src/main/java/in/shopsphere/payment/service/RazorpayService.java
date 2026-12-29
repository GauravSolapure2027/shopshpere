package in.shopsphere.payment.service;

import in.shopsphere.payment.dto.RazorpayOrderResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.HexFormat;
import java.util.Map;

@Service
public class RazorpayService {

    private final RestClient restClient;
    private final String keyId;
    private final String keySecret;

    public RazorpayService(
            @Value("${razorpay.api-url}") String apiUrl,
            @Value("${razorpay.key-id}") String keyId,
            @Value("${razorpay.key-secret}") String keySecret) {

        this.keyId = keyId;
        this.keySecret = keySecret;

        this.restClient = RestClient.builder()
                .baseUrl(apiUrl)
                .defaultHeaders(headers ->
                        headers.setBasicAuth(keyId, keySecret))
                .build();
    }

    public RazorpayOrderResponse createOrder(
            Long orderId, BigDecimal amount) {

        int amountInPaise = amount
                .multiply(BigDecimal.valueOf(100))
                .intValueExact();

        Map<String, Object> request = Map.of(
                "amount", amountInPaise,
                "currency", "INR",
                "receipt", "shopsphere_" + orderId
        );

        return restClient.post()
                .uri("/orders")
                .body(request)
                .retrieve()
                .body(RazorpayOrderResponse.class);
    }

    public boolean verifySignature(
            String razorpayOrderId,
            String razorpayPaymentId,
            String razorpaySignature) {

        try {
            String payload = razorpayOrderId
                    + "|" + razorpayPaymentId;

            Mac mac = Mac.getInstance("HmacSHA256");

            SecretKeySpec secretKey = new SecretKeySpec(
                    keySecret.getBytes(StandardCharsets.UTF_8),
                    "HmacSHA256"
            );

            mac.init(secretKey);

            byte[] hash = mac.doFinal(
                    payload.getBytes(StandardCharsets.UTF_8));

            String generatedSignature =
                    HexFormat.of().formatHex(hash);

            return MessageDigest.isEqual(
                    generatedSignature.getBytes(StandardCharsets.UTF_8),
                    razorpaySignature.getBytes(StandardCharsets.UTF_8)
            );

        } catch (Exception exception) {
            throw new RuntimeException(
                    "Payment signature verification failed",
                    exception);
        }
    }

}

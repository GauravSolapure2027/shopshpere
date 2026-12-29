package in.shopsphere.order.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestClient;

@Configuration
public class RestClientConfig {

    @Bean
    public RestClient.Builder restClientBuilder() {
        return RestClient.builder();
    }

    @Bean
    public RestClient userRestClient(
            RestClient.Builder builder,
            @Value("${services.user.url}") String url) {
        return builder.baseUrl(url).build();
    }

    @Bean
    public RestClient productRestClient(
            RestClient.Builder builder,
            @Value("${services.product.url}") String url) {
        return builder.baseUrl(url).build();
    }

    @Bean
    public RestClient paymentRestClient(
            RestClient.Builder builder,
            @Value("${services.payment.url}") String url) {
        return builder.baseUrl(url).build();
    }


}


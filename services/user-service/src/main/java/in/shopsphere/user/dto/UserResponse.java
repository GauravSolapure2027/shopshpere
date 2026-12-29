package in.shopsphere.user.dto;

import java.time.LocalDateTime;

public record UserResponse(

        Long id,
        String fullName,
        String email,
        String phone,
        LocalDateTime createdAt

) {
}

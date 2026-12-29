package in.shopsphere.user.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UserRequest(

        @NotBlank(message = "Full name is required")
        @Size(max = 100, message = "Full name cannot exceed 100 characters")
        String fullName,

        @NotBlank(message = "Email is required")
        @Email(regexp = "Please provide a valid email")
        @Size(max = 150)
        String email,

        @Size(max = 20, message = "Phone cannot exceed 20 characters")
        String phone

) {


}

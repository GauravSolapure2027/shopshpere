package in.shopsphere.user.service;

import in.shopsphere.user.dto.UserRequest;
import in.shopsphere.user.dto.UserResponse;
import in.shopsphere.user.entity.User;
import in.shopsphere.user.repository.UserRespository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class UserService {

    private final UserRespository userRespository;

    public UserService(UserRespository userRespository) {
        this.userRespository = userRespository;
    }

    //Register a new user
    public UserResponse createUser(UserRequest userRequest) {
        if(userRespository.existsByEmail(userRequest.email())) {
            throw new RuntimeException("User already exist with email : " + userRequest.email());
        }

        User user = new User(userRequest.fullName(), userRequest.email().trim().toLowerCase(), userRequest.phone());

        User saveduser = userRespository.save(user);

        return mapToResponse(saveduser);

    }

    //Get all users
    @Transactional
    public List<UserResponse> getAllUsers() {
        return userRespository.findAll().stream().map(this::mapToResponse).toList();
    }

    //Fetch user via Id
    public UserResponse getUserById(Long id) {
      Optional<User> user = userRespository.findById(id);
        User orElse = user.orElse(null);
        assert orElse != null;
        return mapToResponse(orElse);
    }

    //Update user
    public UserResponse updateUser(Long id, UserRequest userRequest) {
        Optional<User> user = userRespository.findById(id);

        userRespository.findByEmail(userRequest.email().trim().toLowerCase())
                .ifPresent(existing -> {
                    if(!existing.getId().equals(id)) {
                        throw new RuntimeException("Email already used by another user");
                    }
                });
        user.get().setFullName(userRequest.fullName());
        user.get().setEmail(userRequest.email());
        user.get().setPhone(userRequest.phone());

        return mapToResponse(user.orElse(null));

    }

    private UserResponse mapToResponse(User user) {
        return new UserResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getPhone(),
                user.getCreatedAt()
        );
    }
}

package in.shopsphere.user.controller;

import in.shopsphere.user.dto.UserRequest;
import in.shopsphere.user.dto.UserResponse;
import in.shopsphere.user.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    //Create User API
    @PostMapping
    public ResponseEntity<UserResponse> createUser(@RequestBody UserRequest userRequest) {
        in.shopsphere.user.dto.UserResponse response = userService.createUser(userRequest);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);

    }

    //Get All User API
    @GetMapping
    public ResponseEntity<List<UserResponse>> getAllUser() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    //Get User By ID API
    //To be check
    @GetMapping("/id")
    public ResponseEntity<UserResponse> getUserById(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getUserById(id));
    }


}

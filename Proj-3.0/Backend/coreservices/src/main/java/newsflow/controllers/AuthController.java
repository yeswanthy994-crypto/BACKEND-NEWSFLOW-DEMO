package newsflow.controllers;

import java.util.Map;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import newsflow.dto.LoginRequest;
import newsflow.dto.SignupRequest;
import newsflow.dto.UserRequest;
import newsflow.services.AuthService;

@RestController
@RequestMapping({"/auth", "/api/auth"})
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/signup")
    public Map<String, Object> signup(@Valid @RequestBody SignupRequest request) {
        return authService.signup(request);
    }

    @PostMapping({"/signin", "/login"})
    public Map<String, Object> signin(@Valid @RequestBody LoginRequest request) {
        return authService.signin(request);
    }

    @PostMapping("/token")
    public Map<String, Object> token(@Valid @RequestBody LoginRequest request) {
        return authService.signin(request);
    }

    @GetMapping("/rbac")
    public Map<String, Object> rbac(@RequestHeader("Token") String token) {
        return authService.rbac(token);
    }

    @GetMapping("/profile")
    public Map<String, Object> profile(@RequestHeader("Token") String token) {
        return authService.profile(token);
    }

    @GetMapping("/users/{page}/{size}")
    public Map<String, Object> getUsers(
            @PathVariable int page,
            @PathVariable int size,
            @RequestHeader("Token") String token) {
        return authService.getAllUsers(page, size, token);
    }

    @PostMapping("/users")
    public Map<String, Object> saveUser(
            @Valid @RequestBody UserRequest request,
            @RequestHeader("Token") String token) {
        return authService.saveUser(request, token);
    }

    @PutMapping("/users/{userId}")
    public Map<String, Object> updateUser(
            @PathVariable Long userId,
            @Valid @RequestBody UserRequest request,
            @RequestHeader("Token") String token) {
        return authService.updateUser(userId, request, token);
    }

    @DeleteMapping("/users/{userId}")
    public Map<String, Object> deleteUser(
            @PathVariable Long userId,
            @RequestHeader("Token") String token) {
        return authService.deleteUser(userId, token);
    }
}

package newsflow.services;

import java.time.Instant;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import newsflow.dto.AuthUserDto;
import newsflow.dto.LoginRequest;
import newsflow.dto.SignupRequest;
import newsflow.dto.UserRequest;
import newsflow.models.NewsUser;
import newsflow.repositories.NewsUserRepository;

@Service
public class AuthService {

    private final NewsUserRepository userRepository;
    private final PasswordService passwordService;
    private final JwtService jwtService;

    public AuthService(NewsUserRepository userRepository, PasswordService passwordService, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordService = passwordService;
        this.jwtService = jwtService;
    }

    public Map<String, Object> signup(SignupRequest request) {
        Map<String, Object> response = new HashMap<>();
        try {
            String email = normalizeEmail(request.getEmail());
            if (userRepository.existsByEmailIgnoreCase(email)) {
                throw new IllegalArgumentException("Email ID already registered");
            }

            NewsUser user = new NewsUser();
            user.setName(displayName(request));
            user.setPhone(request.getPhone());
            user.setEmail(email);
            user.setPasswordHash(passwordService.hash(request.getPassword()));
            user.setRole(1);
            user.setStatus(1);
            user.setJoinedAt(Instant.now());
            user = userRepository.save(user);
            putAuthResponse(response, "User account has been created", user);
        } catch (Exception ex) {
            putError(response, ex);
        }
        return response;
    }

    public Map<String, Object> signin(LoginRequest request) {
        Map<String, Object> response = new HashMap<>();
        try {
            String email = normalizeEmail(request.getEmail() != null ? request.getEmail() : request.getUsername());
            NewsUser user = userRepository.findByEmailIgnoreCase(email)
                    .orElseThrow(() -> new IllegalArgumentException("Invalid credentials"));

            if (user.getStatus() != 1) throw new IllegalArgumentException("User account is inactive");
            if (!passwordService.matches(request.getPassword(), user.getPasswordHash())) {
                throw new IllegalArgumentException("Invalid credentials");
            }

            putAuthResponse(response, "Sign in successful", user);
        } catch (Exception ex) {
            putError(response, ex);
        }
        return response;
    }

    public Map<String, Object> rbac(String token) {
        Map<String, Object> response = new HashMap<>();
        try {
            NewsUser user = userFromToken(token);
            response.put("code", 200);
            response.put("success", true);
            response.put("fullname", user.getName());
            response.put("role", user.getRole());
            response.put("roleName", roleName(user.getRole()));
            response.put("menulist", menuForRole(user.getRole()));
        } catch (Exception ex) {
            putError(response, ex);
        }
        return response;
    }

    public Map<String, Object> profile(String token) {
        Map<String, Object> response = new HashMap<>();
        try {
            response.put("code", 200);
            response.put("success", true);
            response.put("user", new AuthUserDto(userFromToken(token)));
        } catch (Exception ex) {
            putError(response, ex);
        }
        return response;
    }

    public Map<String, Object> getAllUsers(int page, int size, String token) {
        Map<String, Object> response = new HashMap<>();
        try {
            requireAdmin(token);
            Pageable pageable = PageRequest.of(Math.max(page - 1, 0), size, Sort.by("id").ascending());
            Page<NewsUser> users = userRepository.findAll(pageable);
            response.put("code", 200);
            response.put("success", true);
            response.put("page", page);
            response.put("size", size);
            response.put("totalpages", users.getTotalPages());
            response.put("users", users.getContent().stream().map(AuthUserDto::new).toList());
            response.put("roles", roles());
        } catch (Exception ex) {
            putError(response, ex);
        }
        return response;
    }

    public Map<String, Object> saveUser(UserRequest request, String token) {
        Map<String, Object> response = new HashMap<>();
        try {
            requireAdmin(token);
            String email = normalizeEmail(request.getEmail());
            if (userRepository.existsByEmailIgnoreCase(email)) throw new IllegalArgumentException("Email ID already registered");
            NewsUser user = new NewsUser();
            applyUserRequest(user, request, true);
            user.setJoinedAt(Instant.now());
            userRepository.save(user);
            response.put("code", 200);
            response.put("success", true);
            response.put("message", "User has been created");
        } catch (Exception ex) {
            putError(response, ex);
        }
        return response;
    }

    public Map<String, Object> updateUser(Long id, UserRequest request, String token) {
        Map<String, Object> response = new HashMap<>();
        try {
            requireAdmin(token);
            NewsUser user = userRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("User not found"));
            applyUserRequest(user, request, false);
            userRepository.save(user);
            response.put("code", 200);
            response.put("success", true);
            response.put("message", "User has been updated");
        } catch (Exception ex) {
            putError(response, ex);
        }
        return response;
    }

    public Map<String, Object> deleteUser(Long id, String token) {
        Map<String, Object> response = new HashMap<>();
        try {
            requireAdmin(token);
            userRepository.deleteById(id);
            response.put("code", 200);
            response.put("success", true);
            response.put("message", "User has been deleted");
        } catch (Exception ex) {
            putError(response, ex);
        }
        return response;
    }

    public Map<String, Object> searchUsers(String key, String token) {
        Map<String, Object> response = new HashMap<>();
        try {
            requireAdmin(token);
            response.put("code", 200);
            response.put("success", true);
            response.put("users", userRepository.findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(key, key)
                    .stream().map(AuthUserDto::new).toList());
        } catch (Exception ex) {
            putError(response, ex);
        }
        return response;
    }

    private void applyUserRequest(NewsUser user, UserRequest request, boolean passwordRequired) {
        user.setName(request.getName());
        user.setPhone(request.getPhone());
        user.setEmail(normalizeEmail(request.getEmail()));
        user.setRole(request.getRole());
        user.setStatus(request.getStatus());
        if (request.getPassword() != null && !request.getPassword().isBlank()) {
            user.setPasswordHash(passwordService.hash(request.getPassword()));
        } else if (passwordRequired) {
            throw new IllegalArgumentException("Password is required");
        }
    }

    private NewsUser userFromToken(String token) throws Exception {
        Map<String, Object> payload = jwtService.validateToken(token);
        return userRepository.findByEmailIgnoreCase(payload.get("username").toString())
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
    }

    private NewsUser requireAdmin(String token) throws Exception {
        NewsUser user = userFromToken(token);
        if (user.getRole() != 3) throw new IllegalArgumentException("Admin role required");
        return user;
    }

    private void putAuthResponse(Map<String, Object> response, String message, NewsUser user) {
        String token = jwtService.generateToken(user.getEmail(), user.getRole(), user.getId());
        response.put("code", 200);
        response.put("success", true);
        response.put("message", message);
        response.put("token", token);
        response.put("jwt", token);
        response.put("accessToken", token);
        response.put("tokenType", "Bearer");
        response.put("user", new AuthUserDto(user));
        response.put("menulist", menuForRole(user.getRole()));
    }

    private void putError(Map<String, Object> response, Exception ex) {
        response.put("code", 500);
        response.put("success", false);
        response.put("message", ex.getMessage());
    }

    private String normalizeEmail(String email) {
        if (email == null || email.isBlank()) throw new IllegalArgumentException("Email is required");
        return email.trim().toLowerCase();
    }

    private String displayName(SignupRequest request) {
        String name = request.getName();
        if (name == null || name.isBlank()) name = request.getFullname();
        if (name == null || name.isBlank()) return request.getEmail().split("@")[0];
        return name.trim();
    }

    private List<Map<String, Object>> roles() {
        return List.of(
                Map.of("id", 1, "name", "Reader"),
                Map.of("id", 2, "name", "Editor"),
                Map.of("id", 3, "name", "Admin")
        );
    }

    private String roleName(int role) {
        return role == 3 ? "Admin" : role == 2 ? "Editor" : "Reader";
    }

    private List<Map<String, Object>> menuForRole(int role) {
        List<Map<String, Object>> menus = new ArrayList<>();
        menus.add(Map.of("id", "home", "label", "Home"));
        menus.add(Map.of("id", "explore", "label", "Explore"));
        menus.add(Map.of("id", "saved", "label", "Saved"));
        if (role >= 2) menus.add(Map.of("id", "editor", "label", "Editorial Desk"));
        if (role == 3) menus.add(Map.of("id", "admin", "label", "Users"));
        return menus;
    }
}

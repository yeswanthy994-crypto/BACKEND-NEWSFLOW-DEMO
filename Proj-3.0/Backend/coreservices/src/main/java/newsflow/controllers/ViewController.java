package newsflow.controllers;

import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ViewController {

    @GetMapping("/")
    public Map<String, String> home() {
        return Map.of(
                "status", "running",
                "signup", "/auth/signup",
                "signin", "/auth/signin"
        );
    }
}

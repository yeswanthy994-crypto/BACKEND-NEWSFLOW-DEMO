package newsflow.controllers;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.util.UriComponentsBuilder;

@RestController
@RequestMapping("/api")
public class ArticleProxyController {

    private final HttpClient httpClient;
    private final String nodeUrl;

    public ArticleProxyController(
            @Value("${app.node-service.url:http://localhost:8002}") String nodeUrl) {
        this.httpClient = HttpClient.newHttpClient();
        this.nodeUrl = nodeUrl;
    }

    @GetMapping("/articles")
    public ResponseEntity<String> getArticles(@RequestParam Map<String, String> params) {
        return proxy("GET", "/articles", null, null, params);
    }

    @GetMapping("/articles/featured")
    public ResponseEntity<String> getFeaturedArticles() {
        return proxy("GET", "/articles/featured", null, null, null);
    }

    @GetMapping("/articles/{articleId}")
    public ResponseEntity<String> getArticle(@PathVariable String articleId) {
        return proxy("GET", "/articles/" + articleId, null, null, null);
    }

    @PostMapping("/articles")
    public ResponseEntity<String> createArticle(
            @RequestBody String article,
            @RequestHeader(value = "Token", required = false) String token) {
        return proxy("POST", "/articles", article, token, null);
    }

    @PutMapping("/articles/{articleId}")
    public ResponseEntity<String> updateArticle(
            @PathVariable String articleId,
            @RequestBody String article,
            @RequestHeader(value = "Token", required = false) String token) {
        return proxy("PUT", "/articles/" + articleId, article, token, null);
    }

    @DeleteMapping("/articles/{articleId}")
    public ResponseEntity<String> deleteArticle(
            @PathVariable String articleId,
            @RequestHeader(value = "Token", required = false) String token) {
        return proxy("DELETE", "/articles/" + articleId, null, token, null);
    }

    @PostMapping("/search/semantic")
    public ResponseEntity<String> semanticSearch(@RequestBody String data) {
        return proxy("POST", "/search/semantic", data, null, null);
    }

    @PostMapping("/reading-activity")
    public ResponseEntity<String> readingActivity(
            @RequestBody String data,
            @RequestHeader(value = "Token", required = false) String token) {
        return proxy("POST", "/reading-activity/track-read", data, token, null);
    }

    private ResponseEntity<String> proxy(
            String method,
            String path,
            String body,
            String token,
            Map<String, String> params) {
        try {
            HttpRequest.Builder request = HttpRequest.newBuilder(buildUri(path, params))
                    .header("Accept", MediaType.APPLICATION_JSON_VALUE);

            if (token != null && !token.isBlank()) {
                request.header("Token", token);
            }

            if (body == null) {
                request.method(method, HttpRequest.BodyPublishers.noBody());
            } else {
                request.header("Content-Type", MediaType.APPLICATION_JSON_VALUE)
                        .method(method, HttpRequest.BodyPublishers.ofString(body));
            }

            HttpResponse<String> response = httpClient.send(request.build(), HttpResponse.BodyHandlers.ofString());
            return ResponseEntity.status(response.statusCode())
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(response.body());
        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
                    .contentType(MediaType.APPLICATION_JSON)
                    .body("{\"code\":502,\"success\":false,\"message\":\"" + escapeJson(ex.getMessage()) + "\"}");
        }
    }

    private URI buildUri(String path, Map<String, String> params) {
        UriComponentsBuilder builder = UriComponentsBuilder.fromUriString(nodeUrl + path);
        if (params != null) {
            params.forEach((key, value) -> {
                if (value != null && !value.isBlank()) {
                    builder.queryParam(key, value);
                }
            });
        }
        return builder.build().toUri();
    }

    private String escapeJson(String value) {
        return value == null ? "Proxy request failed" : value.replace("\\", "\\\\").replace("\"", "\\\"");
    }
}

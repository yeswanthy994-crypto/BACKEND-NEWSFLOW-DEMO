package newsflow.services;

import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

@Service
public class JwtService {

    @Value("${app.jwt.secret}")
    private String secret;

    @Value("${app.jwt.expiration-ms}")
    private Long expirationMs;

    public String generateToken(String email) {
        return generateToken(email, 1, 0L);
    }

    public String generateToken(String email, int role, Long id) {
        Map<String, Object> payload = new HashMap<>();
        payload.put("username", email);
        payload.put("email", email);
        payload.put("role", role);
        payload.put("crid", id);
        payload.put("id", id);

        return Jwts.builder()
                .claims(payload)
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + expirationMs))
                .signWith(key())
                .compact();
    }

    public Map<String, Object> validateToken(String token) throws Exception {
        Claims claims = Jwts.parser()
                .verifyWith(key())
                .build()
                .parseSignedClaims(token.replace("Bearer ", ""))
                .getPayload();

        Date expiry = claims.getExpiration();
        if (expiry == null || expiry.before(new Date())) {
            throw new Exception("Invalid token");
        }

        Map<String, Object> payload = new HashMap<>();
        payload.put("username", claims.get("username"));
        payload.put("email", claims.get("email"));
        payload.put("role", claims.get("role"));
        payload.put("crid", claims.get("crid"));
        payload.put("id", claims.get("id"));
        return payload;
    }

    private SecretKey key() {
        return Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
    }
}

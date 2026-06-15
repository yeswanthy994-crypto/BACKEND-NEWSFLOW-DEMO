package newsflow.services;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class PasswordService {
    
    private final BCryptPasswordEncoder passwordEncoder;
    
    public PasswordService() {
        this.passwordEncoder = new BCryptPasswordEncoder();
    }
    
    /**
     * Hash the raw password using BCrypt
     * Use this when registering a new user or updating password
     * 
     * @param rawPassword the plain text password
     * @return the hashed password
     */
    public String hash(String rawPassword) {
        return passwordEncoder.encode(rawPassword);
    }
    
    /**
     * Verify if raw password matches the stored hash
     * Use this during login to validate credentials
     * 
     * @param rawPassword the plain text password provided by user
     * @param storedHash the hashed password stored in database
     * @return true if passwords match, false otherwise
     */
    public boolean matches(String rawPassword, String storedHash) {
        return passwordEncoder.matches(rawPassword, storedHash);
    }
}
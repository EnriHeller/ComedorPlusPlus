package ar.uba.fi.ingsoft1.product_example.email;

import org.springframework.stereotype.Repository;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Repository
public class EmailVerificationTokenRepository {
    private final Map<String, EmailVerificationToken> tokens = new ConcurrentHashMap<>();

    public void save(EmailVerificationToken token) {
        tokens.put(token.getToken(), token);
    }

    public EmailVerificationToken find(String token) {
        return tokens.get(token);
    }

    public void remove(String token) {
        tokens.remove(token);
    }

    public EmailVerificationToken findByEmail(String email) {
        return tokens.values().stream()
                .filter(t -> t.getEmail().equals(email))
                .findFirst()
                .orElse(null);
    }
}
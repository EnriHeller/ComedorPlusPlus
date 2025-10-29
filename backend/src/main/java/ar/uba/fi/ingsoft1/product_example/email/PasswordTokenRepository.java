package ar.uba.fi.ingsoft1.product_example.email;

import org.springframework.stereotype.Repository;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Repository
public class PasswordTokenRepository {
    private final Map<String, PasswordResetToken> tokens = new ConcurrentHashMap<>();

    public void save(PasswordResetToken token) {
        tokens.put(token.getToken(), token);
    }

    public PasswordResetToken find(String token) {
        return tokens.get(token);
    }

    public void remove(String token) {
        tokens.remove(token);
    }
}

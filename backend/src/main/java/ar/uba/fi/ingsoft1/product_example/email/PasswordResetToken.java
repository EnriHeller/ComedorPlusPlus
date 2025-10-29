package ar.uba.fi.ingsoft1.product_example.email;

import lombok.Getter;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
public class PasswordResetToken {
    private final String token;
    private final String email;
    private final LocalDateTime expiration;

    public PasswordResetToken(String email) {
        this.token = UUID.randomUUID().toString();
        this.email = email;
        this.expiration = LocalDateTime.now().plusMinutes(5);
    }

    public boolean isExpired() {
        return LocalDateTime.now().isAfter(expiration);
    }
}

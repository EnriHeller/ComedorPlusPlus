package ar.uba.fi.ingsoft1.product_example.email;

import lombok.Getter;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
public class EmailVerificationToken {
    private final String token;
    private final String email;
    private final LocalDateTime expiration;

    public EmailVerificationToken(String email) {
        this.token = UUID.randomUUID().toString();
        this.email = email;
        this.expiration = LocalDateTime.now().plusHours(24);
    }

    public boolean isExpired() {
        return LocalDateTime.now().isAfter(expiration);
    }
}
package ar.uba.fi.ingsoft1.product_example.email;

import java.util.Map;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import ar.uba.fi.ingsoft1.product_example.user.User;
import ar.uba.fi.ingsoft1.product_example.user.UserRepository;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/email")
@RequiredArgsConstructor
public class EmailController {

    private final EmailService emailService;
    private final PasswordTokenRepository tokenRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @PostMapping("/forgot-password")
    @ResponseStatus(HttpStatus.OK)
    public String forgotPassword(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        String frontendBaseUrl = body.get("frontendBaseUrl");

        // Validar que el usuario existe antes de enviar el correo
        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND,
                    "No se encontró una cuenta con ese correo electrónico");
        }

        // Veo de sacar esto despues
        if (frontendBaseUrl != null && frontendBaseUrl.endsWith("/api")) {
            frontendBaseUrl = frontendBaseUrl.substring(0, frontendBaseUrl.length() - 4);
        }

        PasswordResetToken token = new PasswordResetToken(email);
        tokenRepository.save(token);

        String resetLink = frontendBaseUrl + "/reset-password?token=" + token.getToken();
        String subject = "Restablecer contraseña";
        String message = "Hacé clic para cambiar tu contraseña: " + resetLink;

        emailService.sendEmail(email, subject, message);
        return "Correo enviado a " + email;
    }

    @PostMapping("/reset-password")
    @ResponseStatus(HttpStatus.OK)
    public String resetPassword(@RequestParam String token, @RequestParam String newPassword) {
        PasswordResetToken savedToken = tokenRepository.find(token);

        if (savedToken == null)
            return "Token inválido";
        if (savedToken.isExpired())
            return "Token expirado";

        Optional<User> userOpt = userRepository.findByEmail(savedToken.getEmail());
        if (userOpt.isEmpty()) {
            return "Usuario no encontrado";
        }

        User user = userOpt.get();

        String encodedPassword = passwordEncoder.encode(newPassword);
        user.setPassword(encodedPassword);

        userRepository.save(user);

        tokenRepository.remove(token);

        return "Contraseña actualizada correctamente para " + user.getEmail();
    }
}

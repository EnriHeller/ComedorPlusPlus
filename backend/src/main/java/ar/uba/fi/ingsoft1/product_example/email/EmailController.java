package ar.uba.fi.ingsoft1.product_example.email;

import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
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
    private final EmailVerificationTokenRepository verificationTokenRepository;


    @Value("${app.frontend.base-url}")
    private String frontendBaseUrl;

    @PostMapping("/forgot-password")
    @ResponseStatus(HttpStatus.OK)
    public String forgotPassword(@RequestBody Map<String, String> body) {
        String email = body.get("email");

        // Validar que el usuario existe antes de enviar el correo
        Optional<User> userOpt = userRepository.findByEmail(email);

        if (!userOpt.isEmpty()) {
            PasswordResetToken token = new PasswordResetToken(email);
        tokenRepository.save(token);

            String resetLink = frontendBaseUrl + "/reset-password?token=" + token.getToken();
            String subject = "Restablecer contraseña";
            String message = "Hacé clic para cambiar tu contraseña: " + resetLink;

            emailService.sendEmail(email, subject, message);
        }

        return "De exístir cuenta con el email ingresado, recibirá un correo con instrucciones de restablecimiento. Verifique su casilla.";
    }

    @PostMapping("/reset-password")
    @ResponseStatus(HttpStatus.OK)
    public String resetPassword(@RequestBody Map<String, String> body) {
        String token = body.get("token");
        String newPassword = body.get("newPassword");

        PasswordResetToken savedToken = tokenRepository.find(token);

        if (savedToken == null || savedToken.isExpired()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Token inválido o expirado");
        }

        Optional<User> userOpt = userRepository.findByEmail(savedToken.getEmail());
        if (userOpt.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Usuario no encontrado");
        }

        User user = userOpt.get();

        String encodedPassword = passwordEncoder.encode(newPassword);
        user.setPassword(encodedPassword);

        userRepository.save(user);

        tokenRepository.remove(token);

        return "Contraseña actualizada correctamente para " + user.getEmail();
    }

    @PostMapping("/validate-token")
    @ResponseStatus(HttpStatus.OK)
    public String validateToken(@RequestBody Map<String, String> body) {
        String token = body.get("token");

        PasswordResetToken savedToken = tokenRepository.find(token);
        if (savedToken == null || savedToken.isExpired()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Token inválido o expirado");
        }

        return "Token válido";
    }

    @PostMapping("/send-verification")
    @ResponseStatus(HttpStatus.OK)
    public String sendVerificationEmail(@RequestBody Map<String, String> body) {
        String email = body.get("email");

        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isEmpty()) {
            return "Si el email existe, recibirás un correo de verificación.";
        }

        User user = userOpt.get();
        if (user.isActive()) {
            return "Esta cuenta ya está verificada.";
        }

        // Eliminar token anterior si existe
        Optional<EmailVerificationToken> oldToken = verificationTokenRepository.findByEmail(email);
        oldToken.ifPresent(verificationTokenRepository::delete);

        // Generar nuevo token
        EmailVerificationToken newToken = new EmailVerificationToken(email);
        verificationTokenRepository.save(newToken);

        // Enviar email
        String verificationLink = frontendBaseUrl + "/verify?token=" + newToken.getToken();
        String subject = "Verificá tu cuenta";
        String message = "Para activar tu cuenta, hacé clic en el siguiente enlace:\n" +
                verificationLink + "\n\n" +
                "Este enlace expira en 24 horas.";

        emailService.sendEmail(email, subject, message);

        return "Si el email existe, recibirás un correo de verificación.";
    }

    @GetMapping("/verify")
    @ResponseStatus(HttpStatus.OK)
    public String verifyEmail(@RequestParam String token) {
        Optional<EmailVerificationToken> savedTokenOpt = verificationTokenRepository.findById(token);

        if (savedTokenOpt.isEmpty() || savedTokenOpt.get().isExpired()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Token inválido o expirado");
        }

        EmailVerificationToken savedToken = savedTokenOpt.get();
        Optional<User> userOpt = userRepository.findByEmail(savedToken.getEmail());
        if (userOpt.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Usuario no encontrado");
        }

        User user = userOpt.get();
        if (user.isActive()) {
            return "La cuenta ya estaba verificada";
        }

        // Activar usuario
        user.setActive(true);
        userRepository.save(user);

        // Eliminar token usado
        verificationTokenRepository.delete(savedToken);

        return "Email verificado correctamente. ¡Ahora podés iniciar sesión!";
    }

}

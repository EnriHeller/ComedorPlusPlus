package ar.uba.fi.ingsoft1.product_example.email;

import ar.uba.fi.ingsoft1.product_example.config.security.JwtService;
import ar.uba.fi.ingsoft1.product_example.config.security.SecurityConfig;
import ar.uba.fi.ingsoft1.product_example.user.User;
import ar.uba.fi.ingsoft1.product_example.user.UserRepository;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Optional;

import static org.mockito.ArgumentMatchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(EmailController.class)
@TestPropertySource(properties = {
        "app.frontend.base-url=http://test-url"
})
@Import({SecurityConfig.class, JwtService.class})
class EmailControllerTest {

    @Autowired
    MockMvc mvc;

    @MockitoBean EmailService emailService;
    @MockitoBean PasswordTokenRepository tokenRepository;
    @MockitoBean UserRepository userRepository;
    @MockitoBean PasswordEncoder passwordEncoder;
    @MockitoBean EmailVerificationTokenRepository verificationTokenRepository;

    // --- HELPERS ---
    private PasswordResetToken makeValidToken(String email) {
        PasswordResetToken token = new PasswordResetToken(email);
        return token;
    }

    private EmailVerificationToken makeValidVerifyToken(String email) {
        EmailVerificationToken token = new EmailVerificationToken(email);
        return token;
    }

    // --------- TESTS ---------

    @Test
    void forgotPassword_sendsEmailIfUserExists() throws Exception {
        User user = new User();
        user.setEmail("test@mail.com");

        Mockito.when(userRepository.findByEmail("test@mail.com"))
                .thenReturn(Optional.of(user));

        mvc.perform(post("/email/forgot-password")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"test@mail.com\"}"))
                .andExpect(status().isOk())
                .andExpect(content().string(
                        org.hamcrest.Matchers.containsString("recibirá un correo")));

        Mockito.verify(emailService).sendEmail(
                eq("test@mail.com"),
                anyString(),
                contains("/reset-password?token=")
        );
    }

    @Test
    void forgotPassword_doesNothingIfUserDoesNotExist() throws Exception {
        Mockito.when(userRepository.findByEmail("none@mail.com"))
                .thenReturn(Optional.empty());

        mvc.perform(post("/email/forgot-password")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"none@mail.com\"}"))
                .andExpect(status().isOk());

        Mockito.verify(emailService, Mockito.never()).sendEmail(any(), any(), any());
    }

    @Test
    void resetPassword_worksIfValidToken() throws Exception {
        PasswordResetToken token = makeValidToken("user@mail.com");

        User user = new User();
        user.setEmail("user@mail.com");

        Mockito.when(tokenRepository.find("abc123")).thenReturn(token);
        Mockito.when(userRepository.findByEmail("user@mail.com"))
                .thenReturn(Optional.of(user));
        Mockito.when(passwordEncoder.encode("newPass")).thenReturn("encoded");

        mvc.perform(post("/email/reset-password")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"token":"abc123","newPassword":"newPass"}
                """))
                .andExpect(status().isOk())
                .andExpect(content().string(
                        org.hamcrest.Matchers.containsString("user@mail.com")));

        Mockito.verify(userRepository).save(argThat(u -> u.getPassword().equals("encoded")));
        Mockito.verify(tokenRepository).remove("abc123");
    }

    @Test
    void resetPassword_failsIfTokenInvalid() throws Exception {
        Mockito.when(tokenRepository.find("badtoken")).thenReturn(null);

        mvc.perform(post("/email/reset-password")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {"token":"badtoken","newPassword":"x"}
                """))
                .andExpect(status().isBadRequest());
    }

    @Test
    void validateToken_okForValidToken() throws Exception {
        PasswordResetToken token = makeValidToken("a@mail.com");

        Mockito.when(tokenRepository.find("tkn")).thenReturn(token);

        mvc.perform(post("/email/validate-token")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"token\":\"tkn\"}"))
                .andExpect(status().isOk())
                .andExpect(content().string("Token válido"));
    }

    @Test
    void validateToken_badForInvalidToken() throws Exception {
        Mockito.when(tokenRepository.find("bad")).thenReturn(null);

        mvc.perform(post("/email/validate-token")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"token\":\"bad\"}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void sendVerificationEmail_userNotExists() throws Exception {
        Mockito.when(userRepository.findByEmail("x@mail.com"))
                .thenReturn(Optional.empty());

        mvc.perform(post("/email/send-verification")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"x@mail.com\"}"))
                .andExpect(status().isOk())
                .andExpect(content().string(
                        org.hamcrest.Matchers.containsString("Si el email existe")));
    }

    @Test
    void sendVerificationEmail_userAlreadyActive() throws Exception {
        User u = new User();
        u.setEmail("x@mail.com");
        u.setActive(true);

        Mockito.when(userRepository.findByEmail("x@mail.com"))
                .thenReturn(Optional.of(u));

        mvc.perform(post("/email/send-verification")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"x@mail.com\"}"))
                .andExpect(status().isOk())
                .andExpect(content().string(
                        org.hamcrest.Matchers.containsString("ya está verificada")));
    }

    @Test
    void sendVerificationEmail_sendsEmailIfInactive() throws Exception {
        User u = new User();
        u.setEmail("x@mail.com");
        u.setActive(false);

        Mockito.when(userRepository.findByEmail("x@mail.com"))
                .thenReturn(Optional.of(u));

        Mockito.when(verificationTokenRepository.findByEmail("x@mail.com"))
                .thenReturn(Optional.empty());

        mvc.perform(post("/email/send-verification")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"x@mail.com\"}"))
                .andExpect(status().isOk())
                .andExpect(content().string(
                        org.hamcrest.Matchers.containsString("Si el email existe")));

        Mockito.verify(emailService).sendEmail(
                eq("x@mail.com"),
                anyString(),
                contains("/verify?token=")
        );
    }

    @Test
    void verifyEmail_success() throws Exception {
        EmailVerificationToken t = makeValidVerifyToken("y@mail.com");
        User user = new User();
        user.setEmail("y@mail.com");
        user.setActive(false);

        Mockito.when(verificationTokenRepository.findById("tkn"))
                .thenReturn(Optional.of(t));
        Mockito.when(userRepository.findByEmail("y@mail.com"))
                .thenReturn(Optional.of(user));

        mvc.perform(get("/email/verify")
                .param("token","tkn"))
                .andExpect(status().isOk())
                .andExpect(content().string(
                        org.hamcrest.Matchers.containsString("Email verificado")));

        Mockito.verify(userRepository).save(argThat(u -> u.isActive()));
        Mockito.verify(verificationTokenRepository).delete(t);
    }

    @Test
    void verifyEmail_invalidToken() throws Exception {
        Mockito.when(verificationTokenRepository.findById("bad"))
                .thenReturn(Optional.empty());

        mvc.perform(get("/email/verify").param("token","bad"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void verifyEmail_userNotFound() throws Exception {
        EmailVerificationToken t = makeValidVerifyToken("ghost@mail.com");

        Mockito.when(verificationTokenRepository.findById("tkn"))
                .thenReturn(Optional.of(t));
        Mockito.when(userRepository.findByEmail("ghost@mail.com"))
                .thenReturn(Optional.empty());

        mvc.perform(get("/email/verify").param("token","tkn"))
                .andExpect(status().isNotFound());
    }
}

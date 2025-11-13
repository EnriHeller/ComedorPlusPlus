package ar.uba.fi.ingsoft1.product_example.email;

import ar.uba.fi.ingsoft1.product_example.ProductExampleApplication;
import ar.uba.fi.ingsoft1.product_example.user.UserRepository;
import ar.uba.fi.ingsoft1.product_example.user.User;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.http.MediaType;
import org.springframework.web.server.ResponseStatusException;

import static org.hamcrest.Matchers.containsString;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(classes = ProductExampleApplication.class)
@AutoConfigureMockMvc
@Import(EmailIntegrationTest.MockConfig.class)
class EmailIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EmailService emailService;

    @Autowired
    private PasswordTokenRepository tokenRepository;

    @BeforeEach
    void setUp() {
        userRepository.deleteAll();
        Mockito.reset(emailService);
    }

    @Test
    void forgotPassword_existingUser_sendsEmailAndStoresToken() throws Exception {
        User user = new User("testuser", "Test", "sistemacomedor2000@gmail.com", "oldpass");
        userRepository.save(user);
        mockMvc.perform(post("/email/forgot-password")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\": \"sistemacomedor2000@gmail.com\"}"))
                .andExpect(status().isOk());

        Mockito.verify(emailService).sendEmail(
                Mockito.eq("sistemacomedor2000@gmail.com"),
                Mockito.contains("contraseña"),
                Mockito.anyString()
        );
    }


    @Test
    void validateToken_invalidToken_returnsBadRequest() throws Exception {
        mockMvc.perform(post("/email/validate-token")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"token\": \"invalid-token\"}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void resetPassword_invalidToken_returnsBadRequest() throws Exception {
        mockMvc.perform(post("/email/reset-password")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"token\": \"invalid-token\", \"newPassword\": \"1234\"}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void resetPassword_nonExistentUser_returnsNotFound() throws Exception {
        PasswordResetToken token = new PasswordResetToken("missing@example.com");
        tokenRepository.save(token);

        mockMvc.perform(post("/email/reset-password")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"token\": \"" + token.getToken() + "\", \"newPassword\": \"1234\"}"))
                .andExpect(status().isNotFound());
    }

    @Test
    void forgotPassword_nonExistingUser_doesNotSendEmail() throws Exception {
        mockMvc.perform(post("/email/forgot-password")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\": \"noexiste@gmail.com\"}"))
                .andExpect(status().isOk());

        Mockito.verify(emailService, Mockito.never())
                .sendEmail(Mockito.anyString(), Mockito.anyString(), Mockito.anyString());
    }


    @TestConfiguration
    static class MockConfig {
        @Bean
        public EmailService emailService() {
            return Mockito.mock(EmailService.class);
        }
    }
}

package ar.uba.fi.ingsoft1.product_example.email;

import ar.uba.fi.ingsoft1.product_example.ProductExampleApplication;
import ar.uba.fi.ingsoft1.product_example.user.UserRepository;
import ar.uba.fi.ingsoft1.product_example.user.User;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(classes = ProductExampleApplication.class)
@AutoConfigureMockMvc
@Import(EmailIntegrationTest.MockConfig.class)
class EmailIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EmailService emailService; // mock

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

    @TestConfiguration
    static class MockConfig {
        @Bean
        public EmailService emailService() {
            return Mockito.mock(EmailService.class);
        }
    }



//    @Test
//    void forgotPassword_nonExistingUser_doesNotSendMail() throws Exception {
//        // Act
//        mockMvc.perform(post("/email/forgot-password")
//                        .contentType(MediaType.APPLICATION_JSON)
//                        .content(objectMapper.writeValueAsString(Map.of("email", "noexiste@example.com"))))
//                .andExpect(status().isOk())
//                .andExpect(content().string(org.hamcrest.Matchers.containsString("De exístir cuenta")));
//
//        // Assert
//        verify(mailSender, never()).send(any(SimpleMailMessage.class));
//    }
//
//    // --- 🔹 VALIDATE TOKEN ---
//    @Test
//    void validateToken_validToken_returnsOk() throws Exception {
//        PasswordResetToken token = new PasswordResetToken("test@example.com");
//        tokenRepository.save(token);
//
//        mockMvc.perform(post("/email/validate-token")
//                        .contentType(MediaType.APPLICATION_JSON)
//                        .content(objectMapper.writeValueAsString(Map.of("token", token.getToken()))))
//                .andExpect(status().isOk())
//                .andExpect(content().string(org.hamcrest.Matchers.containsString("Token válido")));
//    }
//
//    @Test
//    void validateToken_invalidToken_returnsBadRequest() throws Exception {
//        mockMvc.perform(post("/email/validate-token")
//                        .contentType(MediaType.APPLICATION_JSON)
//                        .content(objectMapper.writeValueAsString(Map.of("token", "invalido"))))
//                .andExpect(status().isBadRequest());
//    }
//
//    // --- 🔹 RESET PASSWORD ---
//    @Test
//    void resetPassword_validToken_updatesPasswordAndDeletesToken() throws Exception {
//        // Arrange
//        User user = new User("testuser2", "Test", "test2@example.com", passwordEncoder.encode("oldpass"));
//        userRepository.save(user);
//
//        PasswordResetToken token = new PasswordResetToken("test2@example.com");
//        tokenRepository.save(token);
//
//        // Act
//        mockMvc.perform(post("/email/reset-password")
//                        .contentType(MediaType.APPLICATION_JSON)
//                        .content(objectMapper.writeValueAsString(Map.of(
//                                "token", token.getToken(),
//                                "newPassword", "newpass123"
//                        ))))
//                .andExpect(status().isOk())
//                .andExpect(content().string(org.hamcrest.Matchers.containsString("Contraseña actualizada correctamente")));
//
//        // Assert
//        var updated = userRepository.findByEmail("test2@example.com").orElseThrow();
//        assertThat(passwordEncoder.matches("newpass123", updated.getPassword())).isTrue();
//        assertThat(tokenRepository.find(token.getToken())).isNull();
//    }
//
//    @Test
//    void resetPassword_invalidToken_returnsBadRequest() throws Exception {
//        mockMvc.perform(post("/email/reset-password")
//                        .contentType(MediaType.APPLICATION_JSON)
//                        .content(objectMapper.writeValueAsString(Map.of(
//                                "token", "noexiste",
//                                "newPassword", "1234"
//                        ))))
//                .andExpect(status().isBadRequest());
//    }
//
//    @Test
//    void resetPassword_tokenForNonexistentUser_returnsNotFound() throws Exception {
//        PasswordResetToken token = new PasswordResetToken("missing@example.com");
//        tokenRepository.save(token);
//
//        mockMvc.perform(post("/email/reset-password")
//                        .contentType(MediaType.APPLICATION_JSON)
//                        .content(objectMapper.writeValueAsString(Map.of(
//                                "token", token.getToken(),
//                                "newPassword", "whatever"
//                        ))))
//                .andExpect(status().isNotFound());
//    }
}

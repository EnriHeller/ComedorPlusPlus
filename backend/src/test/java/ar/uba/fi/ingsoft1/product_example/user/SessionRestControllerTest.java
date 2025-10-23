package ar.uba.fi.ingsoft1.product_example.user;

import ar.uba.fi.ingsoft1.product_example.config.security.JwtService;
import ar.uba.fi.ingsoft1.product_example.config.security.SecurityConfig;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(controllers = SessionRestController.class)
@Import({SecurityConfig.class, JwtService.class})
class SessionRestControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private UserService userService;

    // login exitoso
    @Test
    @WithMockUser
    void loginUserSuccessfully() throws Exception {
        var token = new TokenDTO("access123", "refresh123");
        when(userService.loginUser(any(UserCredentials.class)))
                .thenReturn(Optional.of(token));

        var request = post("/sessions")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "email": "juan@test.com",
                      "password": "1234"
                    }
                """);

        mockMvc.perform(request).andExpectAll(
                status().isCreated(),
                jsonPath("$.accessToken").value("access123"),
                jsonPath("$.refreshToken").value("refresh123")
        );
    }

    // Credenciales invalidas entonces 401 Unauthorized
    @Test
    @WithMockUser
    void loginUserFailsWithInvalidCredentials() throws Exception {
        when(userService.loginUser(any(UserCredentials.class)))
                .thenReturn(Optional.empty());

        var request = post("/sessions")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "email": "juan@test.com",
                      "password": "wrongpass"
                    }
                """);

        mockMvc.perform(request).andExpectAll(
                status().isUnauthorized()
        );
    }

    // Refresh exitoso
    @Test
    @WithMockUser
    void refreshTokenSuccessfully() throws Exception {
        var token = new TokenDTO("newAccess", "newRefresh");
        when(userService.refresh(any(RefreshDTO.class)))
                .thenReturn(Optional.of(token));

        var request = put("/sessions")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "refreshToken": "valid-refresh-token"
                    }
                """);

        mockMvc.perform(request).andExpectAll(
                status().isOk(),
                jsonPath("$.accessToken").value("newAccess"),
                jsonPath("$.refreshToken").value("newRefresh")
        );
    }

    // Refresh invalido entonces 401 Unauthorized
    @Test
    @WithMockUser
    void refreshTokenFailsWithInvalidToken() throws Exception {
        when(userService.refresh(any(RefreshDTO.class)))
                .thenReturn(Optional.empty());

        var request = put("/sessions")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "refreshToken": "invalid-token"
                    }
                """);

        mockMvc.perform(request).andExpectAll(
                status().isUnauthorized()
        );
    }

    // JSON mal formado entonces 400 Bad Request
    @Test
    @WithMockUser
    void loginReturnsBadRequestForMalformedJson() throws Exception {
        var request = post("/sessions")
                .content("{invalid-json")
                .contentType(MediaType.APPLICATION_JSON);

        mockMvc.perform(request).andExpectAll(
                status().isBadRequest()
        );
    }

    @Test
    @WithMockUser
    void refreshReturnsBadRequestForMalformedJson() throws Exception {
        var request = put("/sessions")
                .content("{")
                .contentType(MediaType.APPLICATION_JSON);

        mockMvc.perform(request).andExpectAll(
                status().isBadRequest()
        );
    }
}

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
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(controllers = UserRestController.class)
@Import({SecurityConfig.class, JwtService.class})
class UserRestControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private UserService userService;

    // usuario nuevo entonces 201 Created
    @Test
    @WithMockUser(roles = {"ADMIN"}) // o sin roles si el endpoint es público
    void signUpCreatesUserSuccessfully() throws Exception {
        var token = new TokenDTO("access123", "refresh123");
        when(userService.createUser(any(UserCreateDTO.class)))
                .thenReturn(Optional.of(token));

        var request = post("/users")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "username": "Juan",
                      "surname": "Pérez",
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

    // usuario ya existente entonces 409 Conflict
    @Test
    @WithMockUser(roles = {"ADMIN"})
    void signUpReturnsConflictIfUserAlreadyExists() throws Exception {
        when(userService.createUser(any(UserCreateDTO.class)))
                .thenReturn(Optional.empty());

        var request = post("/users")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "username": "Juan",
                      "surname": "Pérez",
                      "email": "juan@test.com",
                      "password": "1234"
                    }
                """);

        mockMvc.perform(request).andExpectAll(
                status().isConflict()
        );
    }

    // JSON mal formado entonces 400 Bad Request
    @Test
    @WithMockUser(roles = {"ADMIN"})
    void signUpReturnsBadRequestForMalformedJson() throws Exception {
        var request = post("/users")
                .content("{")
                .contentType(MediaType.APPLICATION_JSON);

        mockMvc.perform(request).andExpectAll(
                status().isBadRequest()
        );
    }

    // Campos faltantes entonces 400 Bad Request
    @Test
    @WithMockUser(roles = {"ADMIN"})
    void signUpReturnsBadRequestForMissingFields() throws Exception {
        var request = post("/users")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                      "username": "",
                      "surname": "Perez",
                      "email": "juan@test.com"
                    }
                """);

        mockMvc.perform(request).andExpectAll(
                status().isBadRequest()
        );
    }
}

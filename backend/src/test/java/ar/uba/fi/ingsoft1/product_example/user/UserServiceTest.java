package ar.uba.fi.ingsoft1.product_example.user;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import ar.uba.fi.ingsoft1.product_example.config.security.JwtService;
import ar.uba.fi.ingsoft1.product_example.user.refresh_token.RefreshTokenService;

class UserServiceTest {

    private UserService userService;

    private static final String USERNAME = "user";
    private static final String EMAIL = "user@test.com";
    private static final String PASSWORD = "password";

    @BeforeEach
    void setup() {
        var passwordEncoder = new BCryptPasswordEncoder();
        var passwordHash = passwordEncoder.encode(PASSWORD);

        UserRepository userRepository = mock();
        when(userRepository.findByEmail(anyString()))
                .thenReturn(Optional.empty());
        when(userRepository.findByEmail(EMAIL))
                .thenReturn(Optional.of(new User(
                    USERNAME,           // name
                    "Rodriguez",             // surname
                    EMAIL,             // email
                    25,                // age (Integer)
                    "M",               // gender
                    "123 Test St",     // address
                    passwordHash,      // password
                    "photo.jpg"        // photo
                )));

        //mockeamos una key
        var key = "0".repeat(64);


        userService = new UserService(
                new JwtService(key, 1L),
                new BCryptPasswordEncoder(),
                userRepository,
                new RefreshTokenService(1L, 20, mock())
        );
    }

    @Test
    void loginUser() {
        var response = userService.loginUser(new UserLoginDTO(EMAIL, PASSWORD));
        assertNotNull(response.orElseThrow());
    }

    @Test
    void loginWithWrongPassword() {
        var response = userService.loginUser(new UserLoginDTO(EMAIL, PASSWORD + "_wrong"));
        assertEquals(Optional.empty(), response);
    }
    @Test
    void loginNonexistentUser() {
        var response = userService.loginUser(new UserLoginDTO("wrong@email.com", PASSWORD));
        assertEquals(Optional.empty(), response);
    }
}
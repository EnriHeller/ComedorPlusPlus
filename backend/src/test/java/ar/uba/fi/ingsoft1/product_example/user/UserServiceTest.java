package ar.uba.fi.ingsoft1.product_example.user;

import ar.uba.fi.ingsoft1.product_example.config.security.JwtService;
import ar.uba.fi.ingsoft1.product_example.config.security.JwtUserDetails;
import ar.uba.fi.ingsoft1.product_example.user.refresh_token.RefreshToken;
import ar.uba.fi.ingsoft1.product_example.user.refresh_token.RefreshTokenService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class UserServiceTest {

    private UserRepository userRepository;
    private RefreshTokenService refreshTokenService;
    private JwtService jwtService;
    private PasswordEncoder passwordEncoder;
    private UserService userService;

    private static final String USERNAME = "juan";
    private static final String SURNAME = "perez";
    private static final String EMAIL = "juan@test.com";
    private static final String PASSWORD = "1234";
    private static final String ENCRYPTED = "hashed";
    private static final User USER = new User(USERNAME, SURNAME, EMAIL, PASSWORD);

//    @BeforeEach
//    void setup() {
//        userRepository = mock(UserRepository.class);
//        refreshTokenService = mock(RefreshTokenService.class);
//        jwtService = mock(JwtService.class);
//        passwordEncoder = mock(PasswordEncoder.class);
//
//        userService = new UserService(jwtService, passwordEncoder, userRepository, refreshTokenService);
//    }
//
//    // loadUserByUsername: usuario encontrado
//    @Test
//    void loadUserByUsernameReturnsUser() {
//        when(userRepository.findByUsername(USERNAME)).thenReturn(Optional.of(USER));
//
//        var result = userService.loadUserByUsername(USERNAME);
//
//        assertEquals(USER, result);
//        verify(userRepository).findByUsername(USERNAME);
//    }
//
//    // loadUserByUsername: usuario no encontrado
//    @Test
//    void loadUserByUsernameThrowsIfNotFound() {
//        when(userRepository.findByUsername(USERNAME)).thenReturn(Optional.empty());
//
//        assertThrows(UsernameNotFoundException.class, () -> userService.loadUserByUsername(USERNAME));
//    }
//
//    // createUser: usuario nuevo entonces crea y devuelve tokens
//    @Test
//    void createUserCreatesNewUserAndReturnsToken() {
//        var data = new UserCreateDTO(USERNAME, SURNAME, EMAIL, null, null, null, null, PASSWORD);
//        when(userRepository.findByEmail(EMAIL)).thenReturn(Optional.empty());
//        when(passwordEncoder.encode(PASSWORD)).thenReturn(ENCRYPTED);
//        when(jwtService.createToken(any(JwtUserDetails.class))).thenReturn("token123");
//        when(refreshTokenService.createFor(any(User.class)))
//                .thenReturn(new RefreshToken("refresh123", USER, java.time.Instant.now().plusSeconds(3600)));
//
//        var result = userService.createUser(data);
//
//        assertTrue(result.isPresent());
//        assertEquals("token123", result.get().accessToken());
//        assertEquals("refresh123", result.get().refreshToken());
//        verify(userRepository).save(any(User.class));
//    }
//
//    // createUser: usuario existente entonces hace login en vez de crear (o sea,
//    // devuelve token)
//    @Test
//    void createUserWithExistingEmailCallsLoginUser() {
//        var data = new UserCreateDTO(USERNAME, SURNAME, EMAIL, null, null, null, null, PASSWORD);
//        when(userRepository.findByEmail(EMAIL)).thenReturn(Optional.of(USER));
//        when(passwordEncoder.matches(PASSWORD, USER.getPassword())).thenReturn(true);
//        when(jwtService.createToken(any(JwtUserDetails.class))).thenReturn("token123");
//        when(refreshTokenService.createFor(USER))
//                .thenReturn(new RefreshToken("refresh123", USER, java.time.Instant.now().plusSeconds(3600)));
//
//        var result = userService.createUser(data);
//
//        assertTrue(result.isPresent());
//        assertEquals("token123", result.get().accessToken());
//    }
//
//    // loginUser: credenciales correctas entonces devuelve tokens
//    @Test
//    void loginUserReturnsTokensIfPasswordMatches() {
//        var creds = new UserLoginDTO(EMAIL, PASSWORD);
//        when(userRepository.findByEmail(EMAIL)).thenReturn(Optional.of(USER));
//        when(passwordEncoder.matches(PASSWORD, USER.getPassword())).thenReturn(true);
//        when(jwtService.createToken(any(JwtUserDetails.class))).thenReturn("access123");
//        when(refreshTokenService.createFor(USER))
//                .thenReturn(new RefreshToken("refresh123", USER, java.time.Instant.now().plusSeconds(3600)));
//
//        var result = userService.loginUser(creds);
//
//        assertTrue(result.isPresent());
//        assertEquals("access123", result.get().accessToken());
//    }
//
//    // loginUser: credenciales incorrectas entonces vacio
//    @Test
//    void loginUserReturnsEmptyIfPasswordInvalid() {
//        var creds = new UserLoginDTO(EMAIL, PASSWORD);
//        when(userRepository.findByEmail(EMAIL)).thenReturn(Optional.of(USER));
//        when(passwordEncoder.matches(PASSWORD, USER.getPassword())).thenReturn(false);
//
//        var result = userService.loginUser(creds);
//
//        assertTrue(result.isEmpty());
//    }
//
//    // refresh: token valido entonces genera nuevos tokens
//    @Test
//    void refreshReturnsTokensIfValid() {
//        var refresh = new RefreshToken("refresh123", USER, java.time.Instant.now().plusSeconds(3600));
//        when(refreshTokenService.findByValue("refresh123")).thenReturn(Optional.of(refresh));
//        when(jwtService.createToken(any(JwtUserDetails.class))).thenReturn("access456");
//        when(refreshTokenService.createFor(USER))
//                .thenReturn(new RefreshToken("newrefresh", USER, java.time.Instant.now().plusSeconds(3600)));
//
//        var result = userService.refresh(new RefreshDTO("refresh123"));
//
//        assertTrue(result.isPresent());
//        assertEquals("access456", result.get().accessToken());
//        assertEquals("newrefresh", result.get().refreshToken());
//    }
//
//    // refresh: token invalido entonces vacio
//    @Test
//    void refreshReturnsEmptyIfInvalid() {
//        when(refreshTokenService.findByValue("badtoken")).thenReturn(Optional.empty());
//
//        var result = userService.refresh(new RefreshDTO("badtoken"));
//
//        assertTrue(result.isEmpty());
//    }
}

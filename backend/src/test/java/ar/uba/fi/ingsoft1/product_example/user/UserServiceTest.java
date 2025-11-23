package ar.uba.fi.ingsoft1.product_example.user;

import ar.uba.fi.ingsoft1.product_example.config.security.JwtService;
import ar.uba.fi.ingsoft1.product_example.config.security.JwtUserDetails;
import ar.uba.fi.ingsoft1.product_example.email.EmailService;
import ar.uba.fi.ingsoft1.product_example.email.EmailVerificationToken;
import ar.uba.fi.ingsoft1.product_example.email.EmailVerificationTokenRepository;
import ar.uba.fi.ingsoft1.product_example.user.refresh_token.RefreshToken;
import ar.uba.fi.ingsoft1.product_example.user.refresh_token.RefreshTokenService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

public class UserServiceTest {

    private JwtService jwtService;
    private PasswordEncoder passwordEncoder;
    private UserRepository userRepository;
    private RefreshTokenService refreshTokenService;
    private EmailService emailService;
    private EmailVerificationTokenRepository verificationTokenRepository;

    private UserService userService;

    // ✔️ Opción 1: record simple para usar en tests
    record TestCredentials(String email, String password) implements UserCredentials {}

    @BeforeEach
    void setup() {
        jwtService = mock(JwtService.class);
        passwordEncoder = mock(PasswordEncoder.class);
        userRepository = mock(UserRepository.class);
        refreshTokenService = mock(RefreshTokenService.class);
        emailService = mock(EmailService.class);
        verificationTokenRepository = mock(EmailVerificationTokenRepository.class);

        userService = new UserService(
                jwtService,
                passwordEncoder,
                userRepository,
                refreshTokenService,
                emailService,
                verificationTokenRepository
        );
    }

    @Test
    void loadUserByUsername_WhenExists_ReturnsUser() {
        User user = new User();
        user.setUsername("pepe");

        when(userRepository.findByUsername("pepe")).thenReturn(Optional.of(user));

        assertEquals(user, userService.loadUserByUsername("pepe"));
    }

    @Test
    void loadUserByUsername_WhenNotFound_ThrowsException() {
        when(userRepository.findByUsername("nope")).thenReturn(Optional.empty());

        assertThrows(UsernameNotFoundException.class,
                () -> userService.loadUserByUsername("nope"));
    }

    // -----------------------------------------------------------------------------------------
    // createUser()
    // -----------------------------------------------------------------------------------------

    @Test
    void createUser_WhenEmailExists_ThrowsConflict() {
        User existing = new User();
        existing.setEmail("a@a.com");

        when(userRepository.findByEmail("a@a.com")).thenReturn(Optional.of(existing));

        UserCreateDTO data = new UserCreateDTO("Pepe", "pepe", "a@a.com", 21,
                Gender.MALE, "Address", "photo", "123");

        assertThrows(ResponseStatusException.class, () -> userService.createUser(data));
    }

    @Test
    void createUser_WhenNewUser_SavesUserAndSendsEmail_AndReturnsEmpty() {
        UserCreateDTO data = new UserCreateDTO("Pepe", "pepe", "a@a.com", 21,
                Gender.MALE, "Address", "photo", "123");

        when(userRepository.findByEmail("a@a.com")).thenReturn(Optional.empty());
        when(passwordEncoder.encode("123")).thenReturn("ENCODED");

        var result = userService.createUser(data);

        // No tokens (email verification needed)
        assertTrue(result.isEmpty());

        // User saved
        ArgumentCaptor<User> userCaptor = ArgumentCaptor.forClass(User.class);
        verify(userRepository).save(userCaptor.capture());
        assertFalse(userCaptor.getValue().isActive());
        assertEquals("ENCODED", userCaptor.getValue().getPassword());

        // Verification token saved
        verify(verificationTokenRepository).save(any(EmailVerificationToken.class));

        // Email sent
        verify(emailService).sendEmail(eq("a@a.com"), anyString(), anyString());
    }

    // -----------------------------------------------------------------------------------------
    // loginUser()
    // -----------------------------------------------------------------------------------------

    @Test
    void loginUser_WhenUserInactive_ThrowsForbidden() {
        User user = new User();
        user.setEmail("a@a.com");
        user.setPassword("HASH");
        user.setActive(false); // ❗ no verificado

        UserCredentials creds = new TestCredentials("a@a.com", "123");

        when(userRepository.findByEmail("a@a.com")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("123", "HASH")).thenReturn(true);

        assertThrows(ResponseStatusException.class,
                () -> userService.loginUser(creds));
    }

    @Test
    void loginUser_WhenCredentialsMatchAndActive_ReturnsTokens() {
        User user = new User();
        user.setEmail("a@a.com");
        user.setPassword("HASH");
        user.setActive(true);

        RefreshToken token = new RefreshToken(
                "REFRESH",
                user,
                Instant.now().plusSeconds(3600)
        );

        UserCredentials creds = new TestCredentials("a@a.com", "123");

        when(userRepository.findByEmail("a@a.com")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("123", "HASH")).thenReturn(true);
        when(jwtService.createToken(any(JwtUserDetails.class))).thenReturn("TOKEN");
        when(refreshTokenService.createFor(user)).thenReturn(token);

        var result = userService.loginUser(creds);

        assertTrue(result.isPresent());
        assertEquals("TOKEN", result.get().accessToken());
        assertEquals("REFRESH", result.get().refreshToken());
    }

    @Test
    void loginUser_WhenWrongPassword_ReturnsEmpty() {
        User user = new User();
        user.setEmail("a@a.com");
        user.setPassword("HASH");
        user.setActive(true);

        UserCredentials creds = new TestCredentials("a@a.com", "123");

        when(userRepository.findByEmail("a@a.com")).thenReturn(Optional.of(user));
        when(passwordEncoder.matches("123", "HASH")).thenReturn(false);

        var result = userService.loginUser(creds);

        assertTrue(result.isEmpty());
    }

    // -----------------------------------------------------------------------------------------
    // refresh()
    // -----------------------------------------------------------------------------------------

    @Test
    void refresh_WhenTokenExists_ReturnsNewTokens() {
        User user = new User();
        user.setId(5L);
        user.setUsername("pepe");

        RefreshToken token = new RefreshToken(
                "refresh",
                user,
                Instant.now().plusSeconds(3600)
        );

        when(refreshTokenService.findByValue("abc")).thenReturn(Optional.of(token));
        when(jwtService.createToken(any(JwtUserDetails.class))).thenReturn("TKN");
        when(refreshTokenService.createFor(user)).thenReturn(
                new RefreshToken("NEW", user, Instant.now().plusSeconds(3600))
        );

        var result = userService.refresh(new RefreshDTO("abc"));

        assertTrue(result.isPresent());
        assertEquals("TKN", result.get().accessToken());
        assertEquals("NEW", result.get().refreshToken());
    }

    @Test
    void refresh_WhenTokenNotFound_ReturnsEmpty() {
        when(refreshTokenService.findByValue("nope")).thenReturn(Optional.empty());

        var result = userService.refresh(new RefreshDTO("nope"));

        assertTrue(result.isEmpty());
    }

    // -----------------------------------------------------------------------------------------
    // updateUser()
    // -----------------------------------------------------------------------------------------

    @Test
    void updateUser_WhenExists_UpdatesFields() {
        User user = new User();
        user.setUsername("old");

        UserUpdateDTO dto = new UserUpdateDTO("newUser", null, null,
                null, null, null, null);

        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
        when(userRepository.save(user)).thenReturn(user);

        var result = userService.updateUser(1L, dto);

        assertTrue(result.isPresent());
        assertEquals("newUser", result.get().getUsername());
    }

    @Test
    void updateUser_WhenNotFound_ReturnsEmpty() {
        when(userRepository.findById(1L)).thenReturn(Optional.empty());

        var result = userService.updateUser(1L,
                new UserUpdateDTO(null, null, null, null, null, null, null));

        assertTrue(result.isEmpty());
    }

    // -----------------------------------------------------------------------------------------
    // updateUserRole()
    // -----------------------------------------------------------------------------------------

    @Test
    void updateUserRole_WhenExists_UpdatesRole() {
        User user = new User();
        user.setRole("USER");

        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
        when(userRepository.save(user)).thenReturn(user);

        var result = userService.updateUserRole(1L, "ADMIN");

        assertTrue(result.isPresent());
        assertEquals("ADMIN", result.get().getRole());
    }

    @Test
    void updateUserRole_WhenNotFound_ReturnsEmpty() {
        when(userRepository.findById(1L)).thenReturn(Optional.empty());

        var result = userService.updateUserRole(1L, "ADMIN");

        assertTrue(result.isEmpty());
    }

    // -----------------------------------------------------------------------------------------
    // findAll, findById
    // -----------------------------------------------------------------------------------------

    @Test
    void findAll_ReturnsRepositoryResult() {
        var list = List.of(new User(), new User());
        when(userRepository.findAll()).thenReturn(list);

        assertEquals(list, userService.findAll());
    }

    @Test
    void findById_ReturnsRepositoryValue() {
        User user = new User();
        when(userRepository.findById(5L)).thenReturn(Optional.of(user));

        assertEquals(Optional.of(user), userService.findById(5L));
    }
}

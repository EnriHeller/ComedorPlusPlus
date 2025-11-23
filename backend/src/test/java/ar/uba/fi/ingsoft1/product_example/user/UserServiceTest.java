//package ar.uba.fi.ingsoft1.product_example.user;
//
//import ar.uba.fi.ingsoft1.product_example.config.security.JwtService;
//import ar.uba.fi.ingsoft1.product_example.config.security.JwtUserDetails;
//import ar.uba.fi.ingsoft1.product_example.user.refresh_token.RefreshToken;
//import ar.uba.fi.ingsoft1.product_example.user.refresh_token.RefreshTokenService;
//import org.junit.jupiter.api.BeforeEach;
//import org.junit.jupiter.api.Test;
//import org.mockito.ArgumentCaptor;
//import org.springframework.security.core.userdetails.UsernameNotFoundException;
//import org.springframework.security.crypto.password.PasswordEncoder;
//
//import java.time.Instant;
//import java.util.List;
//import java.util.Optional;
//
//import static org.junit.jupiter.api.Assertions.*;
//import static org.mockito.ArgumentMatchers.any;
//import static org.mockito.Mockito.*;
//
//public class UserServiceTest {
//
//    private JwtService jwtService;
//    private PasswordEncoder passwordEncoder;
//    private UserRepository userRepository;
//    private RefreshTokenService refreshTokenService;
//    private UserService userService;
//
//    @BeforeEach
//    void setup() {
//        jwtService = mock(JwtService.class);
//        passwordEncoder = mock(PasswordEncoder.class);
//        userRepository = mock(UserRepository.class);
//        refreshTokenService = mock(RefreshTokenService.class);
//
//        userService = new UserService(jwtService, passwordEncoder, userRepository, refreshTokenService);
//    }
//
//    @Test
//    void loadUserByUsername_WhenExists_ReturnsUser() {
//        User user = new User();
//        user.setUsername("pepe");
//
//        when(userRepository.findByUsername("pepe")).thenReturn(Optional.of(user));
//
//        assertEquals(user, userService.loadUserByUsername("pepe"));
//    }
//
//    @Test
//    void loadUserByUsername_WhenNotFound_ThrowsException() {
//        when(userRepository.findByUsername("nope")).thenReturn(Optional.empty());
//
//        assertThrows(UsernameNotFoundException.class,
//                () -> userService.loadUserByUsername("nope"));
//    }
//
//    @Test
//    void createUser_WhenEmailExists_LogsInInstead() {
//        User user = new User();
//        user.setEmail("a@a.com");
//        user.setPassword("hash");
//
//        UserCreateDTO data = new UserCreateDTO("Pepe", "pepe", "a@a.com", 21,Gender.MALE , "Address", "photo", "hash");
//
//        when(userRepository.findByEmail("a@a.com")).thenReturn(Optional.of(user));
//        when(passwordEncoder.matches("hash", "hash")).thenReturn(true);
//        when(jwtService.createToken(any(JwtUserDetails.class))).thenReturn("access");
//        when(refreshTokenService.createFor(any())).thenReturn(new RefreshToken("refresh", user, Instant.now().plusSeconds(3600)));
//
//        var result = userService.createUser(data);
//
//        assertTrue(result.isPresent());
//        assertEquals("access", result.get().accessToken());
//        assertEquals("refresh", result.get().refreshToken());
//    }
//
//    @Test
//    void createUser_WhenNewUser_SavesAndReturnsTokens() {
//        UserCreateDTO data = new UserCreateDTO("Pepe", "pepe", "a@a.com", 21,Gender.MALE , "Address", "photo", "123");
//
//        RefreshToken token = new RefreshToken(
//            "refresh",
//            new User(),
//            Instant.now().plusSeconds(3600)
//        );
//
//        when(userRepository.findByEmail("a@a.com")).thenReturn(Optional.empty());
//        when(passwordEncoder.encode("123")).thenReturn("ENCODED");
//        when(jwtService.createToken(any(JwtUserDetails.class))).thenReturn("access");
//        when(refreshTokenService.createFor(any())).thenReturn(token);
//
//        var result = userService.createUser(data);
//
//        assertTrue(result.isPresent());
//        assertEquals("access", result.get().accessToken());
//        assertEquals("refresh", result.get().refreshToken());
//
//        ArgumentCaptor<User> captor = ArgumentCaptor.forClass(User.class);
//        verify(userRepository).save(captor.capture());
//        assertEquals("ENCODED", captor.getValue().getPassword());
//    }
//
//    @Test
//    void loginUser_WhenCredentialsMatch_ReturnsTokens() {
//        User user = new User();
//        user.setEmail("a@a.com");
//        user.setPassword("HASH");
//
//        RefreshToken token = new RefreshToken(
//            "REFRESH",
//            user,
//            Instant.now().plusSeconds(3600)
//        );
//
//        UserCreateDTO data = new UserCreateDTO("Pepe", "pepe", "a@a.com", 21,Gender.MALE , "Address", "photo", "123");
//
//        when(userRepository.findByEmail("a@a.com")).thenReturn(Optional.of(user));
//        when(passwordEncoder.matches("123", "HASH")).thenReturn(true);
//        when(jwtService.createToken(any(JwtUserDetails.class))).thenReturn("TOKEN");
//        when(refreshTokenService.createFor(user)).thenReturn(token);
//
//        var result = userService.loginUser(data);
//
//        assertTrue(result.isPresent());
//        assertEquals("TOKEN", result.get().accessToken());
//        assertEquals("REFRESH", result.get().refreshToken());
//    }
//
//    @Test
//    void loginUser_WhenWrongPassword_ReturnsEmpty() {
//        User user = new User();
//        user.setEmail("a@a.com");
//        user.setPassword("HASH");
//
//        UserCreateDTO data = new UserCreateDTO("Pepe", "pepe", "a@a.com", 21,Gender.MALE , "Address", "photo", "123");
//
//        when(userRepository.findByEmail("a@a.com")).thenReturn(Optional.of(user));
//        when(passwordEncoder.matches("123", "HASH")).thenReturn(false);
//
//        var result = userService.loginUser(data);
//
//        assertTrue(result.isEmpty());
//    }
//
//    @Test
//    void refresh_WhenTokenExists_ReturnsNewTokens() {
//        User user = new User();
//        user.setId(5L);
//        user.setUsername("pepe");
//
//        RefreshToken token = new RefreshToken(
//            "refresh",
//            user,
//            Instant.now().plusSeconds(3600)
//        );
//
//        when(refreshTokenService.findByValue("abc")).thenReturn(Optional.of(token));
//        when(jwtService.createToken(any(JwtUserDetails.class))).thenReturn("TKN");
//        when(refreshTokenService.createFor(user)).thenReturn(new RefreshToken("NEW", user, Instant.now().plusSeconds(3600)));
//
//        var result = userService.refresh(new RefreshDTO("abc"));
//
//        assertTrue(result.isPresent());
//        assertEquals("TKN", result.get().accessToken());
//        assertEquals("NEW", result.get().refreshToken());
//    }
//
//    @Test
//    void refresh_WhenTokenNotFound_ReturnsEmpty() {
//        when(refreshTokenService.findByValue("nope")).thenReturn(Optional.empty());
//
//        var result = userService.refresh(new RefreshDTO("nope"));
//
//        assertTrue(result.isEmpty());
//    }
//
//    @Test
//    void updateUser_WhenExists_UpdatesFields() {
//        User user = new User();
//        user.setUsername("old");
//
//        UserUpdateDTO dto = new UserUpdateDTO("newUser", null, null, null, null, null, null);
//
//        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
//        when(userRepository.save(user)).thenReturn(user);
//
//        var result = userService.updateUser(1L, dto);
//
//        assertTrue(result.isPresent());
//        assertEquals("newUser", result.get().getUsername());
//    }
//
//    @Test
//    void updateUser_WhenNotFound_ReturnsEmpty() {
//        when(userRepository.findById(1L)).thenReturn(Optional.empty());
//
//        var result = userService.updateUser(1L, new UserUpdateDTO(null, null, null, null, null, null, null));
//
//        assertTrue(result.isEmpty());
//    }
//
//    @Test
//    void updateUserRole_WhenExists_UpdatesRole() {
//        User user = new User();
//        user.setRole("USER");
//
//        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
//        when(userRepository.save(user)).thenReturn(user);
//
//        var result = userService.updateUserRole(1L, "ADMIN");
//
//        assertTrue(result.isPresent());
//        assertEquals("ADMIN", result.get().getRole());
//    }
//
//    @Test
//    void updateUserRole_WhenNotFound_ReturnsEmpty() {
//        when(userRepository.findById(1L)).thenReturn(Optional.empty());
//
//        var result = userService.updateUserRole(1L, "ADMIN");
//
//        assertTrue(result.isEmpty());
//    }
//
//    @Test
//    void findAll_ReturnsRepositoryResult() {
//        var list = List.of(new User(), new User());
//        when(userRepository.findAll()).thenReturn(list);
//
//        assertEquals(list, userService.findAll());
//    }
//
//    @Test
//    void findById_ReturnsRepositoryValue() {
//        User user = new User();
//        when(userRepository.findById(5L)).thenReturn(Optional.of(user));
//
//        assertEquals(Optional.of(user), userService.findById(5L));
//    }
//}

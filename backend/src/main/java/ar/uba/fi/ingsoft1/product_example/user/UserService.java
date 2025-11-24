package ar.uba.fi.ingsoft1.product_example.user;

import ar.uba.fi.ingsoft1.product_example.config.security.JwtService;
import ar.uba.fi.ingsoft1.product_example.config.security.JwtUserDetails;
import ar.uba.fi.ingsoft1.product_example.email.EmailService;
import ar.uba.fi.ingsoft1.product_example.email.EmailVerificationToken;
import ar.uba.fi.ingsoft1.product_example.email.EmailVerificationTokenRepository;
import ar.uba.fi.ingsoft1.product_example.user.refresh_token.RefreshToken;
import ar.uba.fi.ingsoft1.product_example.user.refresh_token.RefreshTokenService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
class UserService implements UserDetailsService {

    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;
    private final RefreshTokenService refreshTokenService;
    private final EmailService emailService;
    private final EmailVerificationTokenRepository verificationTokenRepository;
    
    @Value("${app.frontend.base-url}")
    private String frontendBaseUrl;

    @Autowired
    UserService(JwtService jwtService,
                PasswordEncoder passwordEncoder,
                UserRepository userRepository,
                RefreshTokenService refreshTokenService,
                EmailService emailService,  // ⭐ AGREGAR
                EmailVerificationTokenRepository verificationTokenRepository) { // ⭐ AGREGAR
        this.jwtService = jwtService;
        this.passwordEncoder = passwordEncoder;
        this.userRepository = userRepository;
        this.refreshTokenService = refreshTokenService;
        this.emailService = emailService; // ⭐ AGREGAR
        this.verificationTokenRepository = verificationTokenRepository; // ⭐ AGREGAR
    }


    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        return userRepository.findByUsername(username).orElseThrow(() -> {
            var msg = String.format("Username '%s' not found", username);
            return new UsernameNotFoundException(msg);
        });
    }

    Optional<TokenDTO> createUser(UserCreateDTO data) {
        if (userRepository.findByEmail(data.email()).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "El email ya está registrado");
        }
        
        var user = data.asUser(passwordEncoder::encode);
        user.setActive(false);
        userRepository.save(user);

        EmailVerificationToken token = new EmailVerificationToken(data.email());
        verificationTokenRepository.save(token);

        String verificationLink = frontendBaseUrl + "/verify?token=" + token.getToken();
        String subject = "Verificá tu cuenta - Comedor++";
        String message = "¡Gracias por registrarte en Comedor++!\n\n" +
                "Para activar tu cuenta, hacé clic en el siguiente enlace:\n" +
                verificationLink + "\n\n" +
                "Este enlace expira en 24 horas.\n\n" +
                "Si no te registraste, ignorá este mensaje.";

        emailService.sendEmail(data.email(), subject, message);

        // NO retornar tokens - el usuario debe verificar su email primero
        return Optional.empty();
    }

    Optional<TokenDTO> loginUser(UserCredentials data) {
        Optional<User> maybeUser = userRepository.findByEmail(data.email());

        return maybeUser.filter(user -> {
            // Validar contraseña
            if (!passwordEncoder.matches(data.password(), user.getPassword())) {
                return false;
            }

            // ⭐ AGREGAR ESTA VALIDACIÓN
            if (!user.isActive()) {
                throw new ResponseStatusException(HttpStatus.FORBIDDEN,
                        "Debes verificar tu email antes de iniciar sesión. Revisá tu casilla de correo.");
            }

            return true;
        }).map(this::generateTokens);
    }

    Optional<TokenDTO> refresh(RefreshDTO data) {
        return refreshTokenService.findByValue(data.refreshToken()).map(RefreshToken::user).map(this::generateTokens);
    }

    private TokenDTO generateTokens(User user) {
        String accessToken = jwtService.createToken(new JwtUserDetails(user.getUsername(), user.getRole(), user.getId()));
        RefreshToken refreshToken = refreshTokenService.createFor(user);
        return new TokenDTO(accessToken, refreshToken.value());
    }

    public List<User> findAll() {
        return userRepository.findAll();
    }

    public Optional<User> findById(Long id) {
        return userRepository.findById(id);
    }

    public Optional<User> updateUser(Long id, UserUpdateDTO data) {
        return userRepository.findById(id).map(user -> {
            if (data.username() != null) user.setUsername(data.username());
            if (data.surname() != null) user.setSurname(data.surname());
            if (data.email() != null) user.setEmail(data.email());
            if (data.age() != null) user.setAge(data.age());
            if (data.address() != null) user.setAddress(data.address());
            if (data.gender() != null) user.setGender(data.gender());
            if (data.photo() != null) user.setPhoto(data.photo());
            return userRepository.save(user);
        });
    }

    public Optional<User> updateUserRole(Long id, String newRole) {
        return userRepository.findById(id).map(user -> {
            user.setRole(newRole);
            User saved = userRepository.save(user);

            refreshTokenService.deleteAllForUser(id);

            return saved;
        });
    }
}

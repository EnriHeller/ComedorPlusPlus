package ar.uba.fi.ingsoft1.product_example.user;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.lang.NonNull;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/users")
@Tag(name = "1 - Users")

class UserRestController {
    private final UserService userService;

    @Autowired
    UserRestController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping(produces = "application/json")
    @Operation(summary = "Create a new user")
    @ResponseStatus(HttpStatus.CREATED)
    @ApiResponse(responseCode = "201", description = "User created - verification email sent", content = @Content)
    @ApiResponse(responseCode = "409", description = "User already exists", content = @Content)
    ResponseEntity<?> signUp(@Valid @NonNull @RequestBody UserCreateDTO data)
            throws MethodArgumentNotValidException {
        userService.createUser(data);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new MessageResponse("Usuario registrado exitosamente. Revisa tu correo para verificar tu cuenta."));
    }
    
    // Clase interna para respuesta de mensaje
    record MessageResponse(String message) {}

    @GetMapping
    @Operation(summary = "List all users including role")
    public ResponseEntity<List<UserAdminResponseDTO>> getAllUsersWithRole() {
        List<User> users = userService.findAll();
        List<UserAdminResponseDTO> usersDTO = users.stream()
                .map(user -> new UserAdminResponseDTO(
                        user.getId(),
                        user.getUsername(),
                        user.getSurname(),
                        user.getRole()
                ))
                .toList();
        return ResponseEntity.ok(usersDTO);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get user by ID")
    public ResponseEntity<UserResponseDTO> getUserById(@PathVariable Long id) {
        return userService.findById(id)
                .map(user -> new UserResponseDTO(
                        user.getUsername(),
                        user.getSurname(),
                        user.getEmail(),
                        user.getAge(),
                        user.getAddress(),
                        user.getGender(),
                        user.getPhoto()
                ))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/{id}")
    @Operation(summary = "Update user fields by ID (partial update)")
    public ResponseEntity<UserResponseDTO> updateUser(
            @PathVariable Long id,
            @RequestBody UserUpdateDTO data
    ) {
        return userService.updateUser(id, data)
                .map(user -> new UserResponseDTO(
                        user.getUsername(),
                        user.getSurname(),
                        user.getEmail(),
                        user.getAge(),
                        user.getAddress(),
                        user.getGender(),
                        user.getPhoto()
                ))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/{id}/role")
    public ResponseEntity<UserAdminResponseDTO> updateUserRole(
            @PathVariable Long id,
            @RequestBody UserUpdateRoleDTO data
    ) {
        System.out.println("PATCH /users/" + id + " -> role=" + data.role());
        return userService.updateUserRole(id, data.role())
                .map(user -> new UserAdminResponseDTO(
                        user.getId(),
                        user.getUsername(),
                        user.getSurname(),
                        user.getRole()
                ))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}

package ar.uba.fi.ingsoft1.product_example.user;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.lang.NonNull;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import java.util.List;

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
    @ApiResponse(responseCode = "409", description = "User already exists", content = @Content)
    ResponseEntity<TokenDTO> signUp(@Valid @NonNull @RequestBody UserCreateDTO data)
            throws MethodArgumentNotValidException {
        return userService.createUser(data).map(tk -> ResponseEntity.status(HttpStatus.CREATED).body(tk))
                .orElse(ResponseEntity.status(HttpStatus.CONFLICT).build());
    }

    @GetMapping()
    @Operation(summary = "List all users including role")
    public ResponseEntity<List<UserAdminResponseDTO>> getAllUsersWithRole() {
        List<UserAdminResponseDTO> users = userService.findAll().stream()
                .map(user -> new UserAdminResponseDTO(
                        user.getUsername(),
                        user.getSurname(),
                        user.getRole()
                ))
                .toList();
        return ResponseEntity.ok(users);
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
    @Operation(summary = "Update user role by ID")
    public ResponseEntity<UserAdminResponseDTO> updateUserRole(
            @PathVariable Long id,
            @RequestBody UserUpdateRoleDTO data
    ) {
        return userService.updateUserRole(id, data.role())
                .map(user -> new UserAdminResponseDTO(
                        user.getUsername(),
                        user.getSurname(),
                        user.getRole()
                ))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }


}

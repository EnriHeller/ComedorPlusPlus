package ar.uba.fi.ingsoft1.product_example.user;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.util.function.Function;

public record UserCreateDTO(@NotBlank String username, @NotBlank String surname, @NotBlank @Email String email,
        Integer age, // Opcional
        Gender gender, // Opcional
        String address, // Opcional
        String photo, // Opcional
        @NotBlank @Size(min = 6, message = "La contraseña debe tener al menos 6 caracteres") String password)
        implements UserCredentials {

    @Override
    public String email() {
        return email;
    }

    public User asUser(Function<String, String> encryptPassword) {
        return new User(username, surname, email, age, gender, address, encryptPassword.apply(password), photo);
    }
}

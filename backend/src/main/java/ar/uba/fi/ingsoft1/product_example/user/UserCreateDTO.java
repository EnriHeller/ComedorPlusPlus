package ar.uba.fi.ingsoft1.product_example.user;

import java.util.function.Function;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record UserCreateDTO(@NotBlank String username, @NotBlank String surname, @NotBlank @Email String email,
        Integer age,
        Gender gender,
        String address,
        String photo,
        @NotBlank @Size(min = 6, message = "La contraseña debe tener al menos 6 caracteres") String password)
        implements UserCredentials {

    public User asUser(Function<String, String> encryptPassword) {
        return new User(username, surname, email, age, gender, address, encryptPassword.apply(password), photo);
    }
}

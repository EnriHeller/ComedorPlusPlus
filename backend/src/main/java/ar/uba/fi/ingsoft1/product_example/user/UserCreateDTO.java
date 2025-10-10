package ar.uba.fi.ingsoft1.product_example.user;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;

import java.util.function.Function;

public record UserCreateDTO(
        @NotBlank String username,
        @NotBlank String surname,
        @NotBlank @Email String email,
        Integer age,  // Opcional
        String gender,  // Opcional
        String address,  // Opcional
        String photo,  // Opcional
        @NotBlank String password
) implements UserCredentials {
    
    @Override
    public String username() {
        return username;  // Retorna el username directamente
    }
    
    public User asUser(Function<String, String> encryptPassword) {
        return new User(username, surname, email, age, gender, address, encryptPassword.apply(password), photo);
    }
}

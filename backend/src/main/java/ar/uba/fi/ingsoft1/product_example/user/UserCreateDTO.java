package ar.uba.fi.ingsoft1.product_example.user;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;

import java.util.function.Function;

public record UserCreateDTO(
        @NotBlank String username,
        @NotBlank String surname,
        @NotBlank @Email String email,
        @NotBlank @Positive int age,
        @NotBlank String gender,
        @NotBlank String address,
        String photo,
        @NotBlank String password,
        @NotBlank String role
) implements UserCredentials {
    public User asUser(Function<String, String> encryptPassword) {
        return new User(username, surname, email,age,gender,address,encryptPassword.apply(password),photo,role);
    }
}

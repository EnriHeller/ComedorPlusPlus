package ar.uba.fi.ingsoft1.product_example.user;

public record UserUpdateDTO(
        String username,
        String surname,
        String email,
        Integer age,
        String address,
        Gender gender,
        String photo
) {}

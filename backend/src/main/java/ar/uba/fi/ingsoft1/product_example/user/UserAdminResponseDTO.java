package ar.uba.fi.ingsoft1.product_example.user;

public record UserAdminResponseDTO(
        String username,
        String surname,
        String role
) {}
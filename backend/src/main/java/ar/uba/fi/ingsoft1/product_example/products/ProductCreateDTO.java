package ar.uba.fi.ingsoft1.product_example.products;

import lombok.NonNull;
import org.springframework.validation.annotation.Validated;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

@Validated
public record ProductCreateDTO(
        @NotBlank @NonNull String name,
        @PositiveOrZero @NotNull Integer stock,
        String photo,
        @NotBlank @NonNull String description,
        @PositiveOrZero @NotNull Double price,
        @NotNull ProductType type,
        String photoUrl
) {
    public Product asProduct() {
        return new Product(name, stock, photo, description, price, type, photoUrl);
    }
}

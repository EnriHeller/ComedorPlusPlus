package ar.uba.fi.ingsoft1.product_example.products;

import lombok.NonNull;
import org.springframework.validation.annotation.Validated;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PositiveOrZero;

@Validated
record ProductCreateDTO(
        @NotBlank @NonNull String name,
        @NonNull String description,
        @PositiveOrZero @NonNull Integer price
) {
    public Product asProduct() {
        return new Product(name, description, price);
    }
}

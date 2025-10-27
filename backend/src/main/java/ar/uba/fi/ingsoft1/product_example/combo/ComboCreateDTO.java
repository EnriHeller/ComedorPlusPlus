package ar.uba.fi.ingsoft1.product_example.combo;

import lombok.NonNull;
import org.springframework.validation.annotation.Validated;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PositiveOrZero;

@Validated
record ComboCreateDTO(
        @NotBlank @NonNull String name,
        @NonNull String description,
        @PositiveOrZero @NonNull Integer price
) {
    public Combo asCombo() {
        return new Combo(name, description, price);
    }
}
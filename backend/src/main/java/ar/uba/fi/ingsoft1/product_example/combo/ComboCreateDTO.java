package ar.uba.fi.ingsoft1.product_example.combo;

import jakarta.validation.constraints.NotNull;
import lombok.NonNull;
import org.springframework.validation.annotation.Validated;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PositiveOrZero;

@Validated
public record ComboCreateDTO(
        @NotBlank @NonNull String name,
        @NonNull String description,
        @PositiveOrZero @NotNull Double price,
        String photo,
        String photoUrl
) {
    public Combo asCombo() {
        return new Combo(name, description, price, photo, photoUrl);
    }
}
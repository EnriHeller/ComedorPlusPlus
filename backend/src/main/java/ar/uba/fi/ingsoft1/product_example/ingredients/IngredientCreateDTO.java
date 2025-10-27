package ar.uba.fi.ingsoft1.product_example.ingredients;

import lombok.NonNull;
import org.springframework.validation.annotation.Validated;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.PositiveOrZero;

@Validated
public record IngredientCreateDTO(
        @NotEmpty @NonNull String name,
        @PositiveOrZero @NonNull Integer quantity
) {
    public Ingredient asIngredient() {
        return new Ingredient(name, quantity);
    }
}

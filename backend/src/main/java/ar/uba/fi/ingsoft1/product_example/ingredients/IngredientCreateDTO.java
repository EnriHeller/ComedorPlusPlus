package ar.uba.fi.ingsoft1.product_example.ingredients;

import lombok.NonNull;
import org.springframework.validation.annotation.Validated;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Positive;

@Validated
public record IngredientCreateDTO(
        @NotEmpty @NonNull String name,
        @Positive @NonNull Integer quantity
) {
    public Ingredient asIngredient() {
        return new Ingredient(name, quantity);
    }
}

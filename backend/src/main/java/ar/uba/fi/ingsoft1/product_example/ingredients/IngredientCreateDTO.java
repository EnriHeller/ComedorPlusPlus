package ar.uba.fi.ingsoft1.product_example.ingredients;

import lombok.NonNull;
import org.springframework.validation.annotation.Validated;

@Validated
public record IngredientCreateDTO(
        @NonNull String name,
        @NonNull Integer quantity,
        @NonNull Integer price
) {
    public Ingredient asIngredient() {
        return new Ingredient(name, quantity, price);
    }
}

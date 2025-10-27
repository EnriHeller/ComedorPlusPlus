package ar.uba.fi.ingsoft1.product_example.ingredients;

import java.util.Optional;

import jakarta.validation.constraints.PositiveOrZero;

record IngredientUpdateDTO(
        Optional<String> name,
        @PositiveOrZero Optional<Integer> quantity
) {
    public Ingredient applyTo(Ingredient ingredient) {
        name.ifPresent(ingredient::setName);
        quantity.ifPresent(ingredient::setQuantity);
        return ingredient;
    }
}

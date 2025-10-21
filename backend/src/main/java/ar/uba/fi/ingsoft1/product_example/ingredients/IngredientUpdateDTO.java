package ar.uba.fi.ingsoft1.product_example.ingredients;

import java.util.Optional;

record IngredientUpdateDTO(
        Optional<String> name,
        Optional<Integer> quantity
) {
    public Ingredient applyTo(Ingredient ingredient) {
        name.ifPresent(ingredient::setName);
        quantity.ifPresent(ingredient::setQuantity);
        return ingredient;
    }
}

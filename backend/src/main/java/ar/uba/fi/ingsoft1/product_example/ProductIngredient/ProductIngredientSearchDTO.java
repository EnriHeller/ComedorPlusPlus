package ar.uba.fi.ingsoft1.product_example.ProductIngredient;

import java.util.Optional;

public record ProductIngredientSearchDTO(
        Optional<Long> productId,
        Optional<Long> ingredientId
) {
}

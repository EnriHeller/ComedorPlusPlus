package ar.uba.fi.ingsoft1.product_example.ProductIngredient;

import java.util.Optional;
import jakarta.validation.constraints.Positive;

public record ProductIngredientUpdateDTO(Optional<@Positive Double> quantity) {
    public ProductIngredient applyTo(ProductIngredient productIngredient) {
        quantity.ifPresent(productIngredient::setQuantity);
        return productIngredient;
    }
}

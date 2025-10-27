package ar.uba.fi.ingsoft1.product_example.ProductIngredient;

import ar.uba.fi.ingsoft1.product_example.ingredients.Ingredient;
import ar.uba.fi.ingsoft1.product_example.products.Product;
import lombok.NonNull;
import org.springframework.validation.annotation.Validated;
import jakarta.validation.constraints.Positive;

import java.util.function.LongFunction;

@Validated
public record ProductIngredientCreateDTO(
        @Positive @NonNull Double quantity,
        long productId,
        long ingredientId
) {
    public ProductIngredient asProductIngredient(LongFunction<Product> getProduct, LongFunction<Ingredient> getIngredient) {
        return new ProductIngredient(
                new ProductIngredientPK(productId, ingredientId),
                getProduct.apply(productId),
                getIngredient.apply(ingredientId),
                quantity
        );
    }
}

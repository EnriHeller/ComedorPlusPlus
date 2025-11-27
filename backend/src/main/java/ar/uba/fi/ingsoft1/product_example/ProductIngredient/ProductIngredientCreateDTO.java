package ar.uba.fi.ingsoft1.product_example.ProductIngredient;

import java.util.function.LongFunction;

import org.springframework.validation.annotation.Validated;

import ar.uba.fi.ingsoft1.product_example.ingredients.Ingredient;
import ar.uba.fi.ingsoft1.product_example.products.Product;
import jakarta.validation.constraints.Positive;
import lombok.NonNull;

@Validated
public record ProductIngredientCreateDTO(@Positive @NonNull Integer quantity, @NonNull long productId, @NonNull long ingredientId) {
    public ProductIngredient asProductIngredient(LongFunction<Product> getProduct,
            LongFunction<Ingredient> getIngredient) {
        return new ProductIngredient(new ProductIngredientPK(productId, ingredientId), getProduct.apply(productId),
                getIngredient.apply(ingredientId), quantity);
    }
}

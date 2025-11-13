package ar.uba.fi.ingsoft1.product_example.ProductIngredient;

import java.util.List;

import org.springframework.validation.annotation.Validated;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Positive;
import lombok.NonNull;

@Validated
public record ProductIngredientBatchCreateDTO(
                @NonNull Long productId,
                @NotEmpty @Valid List<SingleProductIngredientDTO> ingredients) {
        public record SingleProductIngredientDTO(
                        @NonNull Long ingredientId,
                        @Positive @NonNull Integer quantity) {
        }
}

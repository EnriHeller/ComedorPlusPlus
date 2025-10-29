package ar.uba.fi.ingsoft1.product_example.ProductIngredient;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import lombok.NonNull;
import org.springframework.validation.annotation.Validated;

import java.util.List;

@Validated
public record ProductIngredientBatchCreateDTO(
        @NonNull Long productId,
        @NotEmpty @Valid List<SingleProductIngredientDTO> ingredients
) {
    public record SingleProductIngredientDTO(
            @NonNull Long ingredientId,
            @NonNull Double quantity
    ) {}
}

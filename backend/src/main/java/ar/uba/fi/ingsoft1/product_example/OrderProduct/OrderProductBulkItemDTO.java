package ar.uba.fi.ingsoft1.product_example.OrderProduct;

import lombok.NonNull;
import jakarta.validation.constraints.PositiveOrZero;

public record OrderProductBulkItemDTO(
        @NonNull
        @PositiveOrZero(message = "La cantidad debe ser mayor o igual a 0")
        Integer quantity,

        @NonNull
        Long productId
) { }

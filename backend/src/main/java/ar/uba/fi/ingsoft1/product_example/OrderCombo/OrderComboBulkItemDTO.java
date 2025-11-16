package ar.uba.fi.ingsoft1.product_example.OrderCombo;

import lombok.NonNull;
import jakarta.validation.constraints.PositiveOrZero;

public record OrderComboBulkItemDTO(
        @NonNull
        @PositiveOrZero
        Integer quantity,

        @NonNull
        Long comboId
) { }


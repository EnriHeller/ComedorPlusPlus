package ar.uba.fi.ingsoft1.product_example.OrderCombo;

import lombok.NonNull;

import org.springframework.validation.annotation.Validated;

import jakarta.validation.constraints.Positive;

@Validated
public record OrderComboBulkItemDTO(
        @NonNull
        @Positive
        Integer quantity,

        @NonNull
        Long comboId
) { }


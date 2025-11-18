package ar.uba.fi.ingsoft1.product_example.OrderProduct;

import lombok.NonNull;

import org.springframework.validation.annotation.Validated;

import jakarta.validation.constraints.Positive;

@Validated
public record OrderProductBulkItemDTO(
        @NonNull
        @Positive(message = "La cantidad debe ser mayor a 0")
        Integer quantity,

        @NonNull
        Long productId
) { }

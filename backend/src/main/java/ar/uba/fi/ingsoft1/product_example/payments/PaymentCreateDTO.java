package ar.uba.fi.ingsoft1.product_example.payments;

import jakarta.validation.constraints.NotNull;

public record PaymentCreateDTO(
        @NotNull Long orderId,
        @NotNull Long studentId,
        @NotNull PaymentType type
) {}

package ar.uba.fi.ingsoft1.product_example.payments;

import lombok.NonNull;

public record PaymentCreateDTO(
        @NonNull Long orderId,
        @NonNull Long studentId,
        @NonNull Double amount,
        @NonNull PaymentType type
) {}

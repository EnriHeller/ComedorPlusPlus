package ar.uba.fi.ingsoft1.product_example.payments;

import java.time.LocalDateTime;

public record PaymentDTO(
        Long id,
        Double amount,
        PaymentStatus status,
        Long orderId,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
    public PaymentDTO(Payment payment) {
        this(
                payment.getId(),
                payment.getAmount(),
                payment.getStatus(),
                payment.getOrder().getId(),
                payment.getCreatedAt(),
                payment.getUpdatedAt()
        );
    }
}

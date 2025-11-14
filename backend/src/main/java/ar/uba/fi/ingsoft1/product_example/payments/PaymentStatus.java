package ar.uba.fi.ingsoft1.product_example.payments;

public enum PaymentStatus {
    PENDING,   // Pago creado, esperando confirmación
    APPROVED,  // Pago confirmado
    REJECTED,  // Pago fallido o rechazado
}

package ar.uba.fi.ingsoft1.product_example.orders;

public enum OrderStatus {
    PENDING,    // pedido creado pero no procesado
    PROCESSING, // pedido en preparación
    COMPLETED,  // pedido finalizado
    CANCELED    // pedido cancelado
}

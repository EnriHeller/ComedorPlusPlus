package ar.uba.fi.ingsoft1.product_example.orders;

public enum OrderStatus {
    PENDING,    // pedido creado pero no procesado
    PROCESSING, // pedido en preparación
    READY,      // pedido listo para entregar
    CANCELED,   // pedido cancelado
    COMPLETED,  // pedido entregado al cliente
}

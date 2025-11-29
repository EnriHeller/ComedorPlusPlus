package ar.uba.fi.ingsoft1.product_example.payments;

public interface PaymentStrategy {
    void processPayment(Payment payment);
}

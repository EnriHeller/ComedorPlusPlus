package ar.uba.fi.ingsoft1.product_example.payments.strategy;

import ar.uba.fi.ingsoft1.product_example.payments.Payment;

public interface PaymentStrategy {
    void processPayment(Payment payment);
}

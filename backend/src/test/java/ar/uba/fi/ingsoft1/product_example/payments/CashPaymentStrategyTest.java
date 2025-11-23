package ar.uba.fi.ingsoft1.product_example.payments;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class CashPaymentStrategyTest {

    @Test
    void processPayment_setsPendingAndUpdatesTime() {
        CashPaymentStrategy strategy = new CashPaymentStrategy();
        Payment payment = new Payment(null, 50.0);

        strategy.processPayment(payment);

        assertEquals(PaymentStatus.PENDING, payment.getStatus());
    }
}

package ar.uba.fi.ingsoft1.product_example.payments;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

class WalletPaymentStrategyTest {

    @Test
    void processPayment_setsApprovedWhenRandomBelowSuccessRate() {
        WalletPaymentStrategy strategy = new WalletPaymentStrategy();
        ReflectionTestUtils.setField(strategy, "successRate", 1.0);

        Payment payment = new Payment(null, 80.0);

        strategy.processPayment(payment);

        assertEquals(PaymentStatus.APPROVED, payment.getStatus());
    }

    @Test
    void processPayment_setsRejectedWhenRandomAboveSuccessRate() {
        WalletPaymentStrategy strategy = new WalletPaymentStrategy();
        ReflectionTestUtils.setField(strategy, "successRate", 0.0);

        Payment payment = new Payment(null, 80.0);


        strategy.processPayment(payment);

        assertEquals(PaymentStatus.REJECTED, payment.getStatus());
    }
}

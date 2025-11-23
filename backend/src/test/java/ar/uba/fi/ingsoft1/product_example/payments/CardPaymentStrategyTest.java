package ar.uba.fi.ingsoft1.product_example.payments;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.util.ReflectionTestUtils;

@ExtendWith(MockitoExtension.class)
class CardPaymentStrategyTest {

    @Test
    void processPayment_setsApprovedWhenRandomBelowSuccessRate() {
        CardPaymentStrategy strategy = new CardPaymentStrategy();
        ReflectionTestUtils.setField(strategy, "successRate", 1.0); 

        Payment payment = new Payment(null, 100.0);

        strategy.processPayment(payment);

        assertEquals(PaymentStatus.APPROVED, payment.getStatus());
    }

    @Test
    void processPayment_setsRejectedWhenRandomAboveSuccessRate() {
        CardPaymentStrategy strategy = new CardPaymentStrategy();
        ReflectionTestUtils.setField(strategy, "successRate", 0.0);

        Payment payment = new Payment(null, 100.0);

        strategy.processPayment(payment);

        assertEquals(PaymentStatus.REJECTED, payment.getStatus());
    }
}

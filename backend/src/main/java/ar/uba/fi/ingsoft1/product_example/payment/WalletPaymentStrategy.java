@Component("walletPaymentStrategy")
public class WalletPaymentStrategy implements PaymentStrategy {

    @Override
    public void processPayment(Payment payment) {
        // Simula una aprobacion o rechazo aleatorio
        boolean approved = Math.random() > 0.1; // 90% de exito
        payment.setStatus(approved ? PaymentStatus.APPROVED : PaymentStatus.REJECTED);
    }
}

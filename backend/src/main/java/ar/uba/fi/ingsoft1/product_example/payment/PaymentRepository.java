package ar.uba.fi.ingsoft1.product_example.payments;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface PaymentRepository extends JpaRepository<Payment, Long> {

    // Buscar por estado (útil para admin)
    List<Payment> findByStatus(PaymentStatus status);

    // Buscar el pago asociado a una orden específica
    Optional<Payment> findByOrderId(Long orderId);

    // Buscar todos los pagos de un estudiante
    List<Payment> findByStudentId(Long studentId);
}

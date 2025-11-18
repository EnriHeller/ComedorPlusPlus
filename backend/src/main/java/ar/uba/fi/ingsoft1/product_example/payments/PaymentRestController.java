package ar.uba.fi.ingsoft1.product_example.payments;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/payments")
@Validated
@RequiredArgsConstructor
@Tag(name = "Payments")
public class PaymentRestController {

    private final PaymentService paymentService;


    @PostMapping
    public ResponseEntity<?> createPayment(@Valid @RequestBody PaymentCreateDTO data) {

        try {
            PaymentDTO result = paymentService.createPayment(data);

            // Si el pago fue rechazado, devolvemos 402
            if (result.status() == PaymentStatus.REJECTED) {
                return ResponseEntity
                        .status(402)
                        .body(result);
            }

            // Si el pago quedo fue aceptado (OK o PROCESSING), creado correctamente
            return ResponseEntity.status(HttpStatus.CREATED).body(result);

        } catch (IllegalArgumentException e) {
            // Errores controlados (orden no encontrada)
            return ResponseEntity.badRequest().body(e.getMessage());

        } catch (RuntimeException e) {
            // Cualquier otro error
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        }
    }

    @GetMapping
    public List<PaymentDTO> getAllPayments() {
        return paymentService.getAllPayments();
    }

    @GetMapping("/{id}")
    public ResponseEntity<PaymentDTO> getPaymentById(@PathVariable Long id) {
        return paymentService.getPaymentById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    @PostMapping("/{id}/confirm")
    public ResponseEntity<PaymentDTO> confirmPayment(
            @PathVariable Long id,
            @RequestParam boolean approved
    ) {
        Optional<PaymentDTO> payment = paymentService.confirmPayment(id, approved);
        return payment.map(ResponseEntity::ok)
                .orElse(ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }
}

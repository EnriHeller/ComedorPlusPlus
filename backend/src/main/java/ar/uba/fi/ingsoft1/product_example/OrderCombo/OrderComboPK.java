package ar.uba.fi.ingsoft1.product_example.OrderCombo;

import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

@Embeddable
@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderComboPK implements Serializable {
    private Long orderId;
    private Long comboId;
}

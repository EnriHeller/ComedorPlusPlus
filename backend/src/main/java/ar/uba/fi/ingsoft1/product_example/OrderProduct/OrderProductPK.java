package ar.uba.fi.ingsoft1.product_example.OrderProduct;

import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;

@Embeddable
@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderProductPK implements Serializable {
    private Long orderId;
    private Long productId;
}

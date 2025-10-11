package ar.uba.fi.ingsoft1.product_example.ComboProduct;

import java.io.Serializable;
import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Embeddable
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ComboProductPK implements Serializable {
    private Long comboId;
    private Long productId;
}

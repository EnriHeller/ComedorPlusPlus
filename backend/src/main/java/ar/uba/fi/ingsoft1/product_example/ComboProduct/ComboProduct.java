package ar.uba.fi.ingsoft1.product_example.ComboProduct;


import ar.uba.fi.ingsoft1.product_example.combo.Combo;
import ar.uba.fi.ingsoft1.product_example.products.Product;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(uniqueConstraints = @UniqueConstraint(columnNames = {"combo_id", "product_id"}))
public class ComboProduct {

    @Id
    @GeneratedValue
    private Long id;

    @ManyToOne
    @JoinColumn(nullable = false,
            foreignKey = @ForeignKey(
                    foreignKeyDefinition = "FOREIGN KEY (combo_id) REFERENCES combo(id) ON DELETE CASCADE"
            )
    )
    private Combo combo;
    @ManyToOne
    @JoinColumn(nullable = false,
            foreignKey = @ForeignKey(
                    foreignKeyDefinition = "FOREIGN KEY (product_id) REFERENCES product(id) ON DELETE CASCADE"
            )
    )
    private Product product;
    private Integer quantity;
    public ComboProduct(Combo combo, Product product, Integer quantity) {
        this.combo = combo;
        this.product = product;
        this.quantity = quantity;
    }
}



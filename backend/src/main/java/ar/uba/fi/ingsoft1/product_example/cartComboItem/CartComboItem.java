package ar.uba.fi.ingsoft1.product_example.cartComboItem;

import ar.uba.fi.ingsoft1.product_example.cart.Cart;
import ar.uba.fi.ingsoft1.product_example.combo.Combo;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CartComboItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "cart_id")
    private Cart cart;

    @ManyToOne
    @JoinColumn(name = "combo_id", nullable = false)
    private Combo combo;

    private Integer quantity;

    public CartComboItem(Cart cart, Combo combo, Integer quantity) {
        this.cart = cart;
        this.combo = combo;
        this.quantity = quantity;
    }

    public Double getSubtotal() {
        return combo.getPrice() * quantity;
    }

}




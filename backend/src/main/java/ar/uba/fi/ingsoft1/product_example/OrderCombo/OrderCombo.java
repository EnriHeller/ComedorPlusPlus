package ar.uba.fi.ingsoft1.product_example.OrderCombo;

import ar.uba.fi.ingsoft1.product_example.orders.Order;
import ar.uba.fi.ingsoft1.product_example.combo.Combo;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.EqualsAndHashCode;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
public class OrderCombo {

    @EmbeddedId
    @EqualsAndHashCode.Include
    private OrderComboPK id;

    @ManyToOne
    @MapsId("orderId")
    @JoinColumn(name = "order_id")
    private Order order;

    @ManyToOne
    @MapsId("comboId")
    @JoinColumn(name = "combo_id")
    private Combo combo;

    @Column(nullable = false)
    private Integer quantity;

    public OrderCombo(Order order, Combo combo, Integer quantity) {
        this.order = order;
        this.combo = combo;
        this.id = new OrderComboPK(order.getId(), combo.getId());
        this.quantity = quantity;
    }
}

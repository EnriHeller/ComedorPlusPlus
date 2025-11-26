package ar.uba.fi.ingsoft1.product_example.orders;

import java.util.HashSet;
import java.util.Set;

import ar.uba.fi.ingsoft1.product_example.OrderCombo.OrderCombo;
import ar.uba.fi.ingsoft1.product_example.OrderProduct.OrderProduct;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.EqualsAndHashCode;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "orders")
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
public class Order {
    @Id
    @GeneratedValue
    @EqualsAndHashCode.Include
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private Double price;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<OrderProduct> orderProducts = new HashSet<>();

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<OrderCombo> orderCombos = new HashSet<>();

    @Enumerated(EnumType.STRING)
    private OrderStatus status;

    // Transient no esta en la base de datos
    @Transient
    private OrderState state;

    public Order(String name, Double price, Long userId) {
        this.name = name;
        this.status = OrderStatus.PENDING;
        this.state = new PendingState();
        this.price = price;
        this.userId = userId;
    }
}

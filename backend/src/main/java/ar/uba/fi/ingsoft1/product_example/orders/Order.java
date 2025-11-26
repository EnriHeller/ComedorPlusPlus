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
import jakarta.persistence.Transient;
import jakarta.persistence.PostLoad;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.EqualsAndHashCode;

import ar.uba.fi.ingsoft1.product_example.orders.state.*;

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

    private String name;
    private Double price;

    @Column(name = "user_id")
    private Long userId;

    @Enumerated(EnumType.STRING)
    private OrderStatus status;

    @Transient
    private OrderState state;

    public Order(String name, Double price, Long userId) {
        this.name = name;
        this.status = OrderStatus.PENDING;
        this.state = new PendingState();
        this.price = price;
        this.userId = userId;
    }

    // Actualiza el estado después de cargar la entidad desde la base de datos
    @PostLoad
    public void onLoad() {
        rebuildState();
    }

    public void rebuildState() {
        switch (this.status) {
            case PENDING -> this.state = new PendingState();
            case PROCESSING -> this.state = new ProcessingState();
            case READY -> this.state = new ReadyState();
            case COMPLETED -> this.state = new CompletedState();
            case CANCELED -> this.state = new CanceledState();
        }
    }

    public void setState(OrderState newState) {
        this.state = newState;
        this.status = newState.getStatus();
    }

    // ------------------------------
    // Métodos del Patron State
    // ------------------------------

    public void pagar() {
        this.state.toProcessing(this);
    }

    public void cancelar() {
        this.state.cancel(this);
    }

    public void marcarListo() {
        this.state.toReady(this);
    }

    public void completar() {
        this.state.toCompleted(this);
    }
}


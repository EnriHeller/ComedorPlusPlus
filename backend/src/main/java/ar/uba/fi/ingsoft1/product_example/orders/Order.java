package ar.uba.fi.ingsoft1.product_example.orders;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "orders")
public class Order {
    @Id
    @GeneratedValue
    private Long id;

    private String name;


    @Enumerated(EnumType.STRING)
    private OrderStatus status;

    public Order(String name) {
        this.name = name;
        this.status = OrderStatus.PENDING;
    }
}


















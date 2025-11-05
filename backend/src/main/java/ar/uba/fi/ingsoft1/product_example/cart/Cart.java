package ar.uba.fi.ingsoft1.product_example.cart;

import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItem;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItem;
import ar.uba.fi.ingsoft1.product_example.user.User;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Cart {
    @Id
    @GeneratedValue
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id", unique = true)
    private User user;

    @OneToMany(mappedBy = "cart", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<CartProductItem> productItems = new HashSet<>();

    @OneToMany(mappedBy = "cart", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<CartComboItem> comboItems = new HashSet<>();


    public Cart(User user) {
        this.user = user;
        this.productItems = new HashSet<>();
        this.comboItems = new HashSet<>();
    }

    public Double getTotalPrice() {
        double totalProducts = productItems.stream()
                .mapToDouble(CartProductItem::getSubtotal)
                .sum();
        double totalCombos = comboItems.stream()
                .mapToDouble(CartComboItem::getSubtotal)
                .sum();
        return totalProducts + totalCombos;
    }

    public void clear() {
        productItems.clear();
        comboItems.clear();
    }

}


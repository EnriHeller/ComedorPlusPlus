package ar.uba.fi.ingsoft1.product_example.cart;

import ar.uba.fi.ingsoft1.product_example.cartComboItem.CartComboItem;
import ar.uba.fi.ingsoft1.product_example.cartProductItem.CartProductItem;
import ar.uba.fi.ingsoft1.product_example.pricedEntity.PricedEntity;
import ar.uba.fi.ingsoft1.product_example.pricedItem.PricedItem;
import ar.uba.fi.ingsoft1.product_example.promotions.model.Promotion;
import ar.uba.fi.ingsoft1.product_example.user.User;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Stream;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
public class Cart {
    @Id
    @GeneratedValue
    @EqualsAndHashCode.Include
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

    public Double getTotalPrice(List<Promotion> activePromotions) {
        List<PricedItem> allItems = Stream.concat(productItems.stream(), comboItems.stream())
                .toList();

        List<PricedItem> promoItems = new ArrayList<>(allItems);

        double total = 0;
        for (PricedItem item : allItems) {
            total += item.getSubtotal(promoItems, activePromotions);
        }

        return total;
    }

    public void clear() {
        productItems.clear();
        comboItems.clear();
    }

    public int countProducts(Long productId) {
        return Stream.concat(productItems.stream(), comboItems.stream())
                .mapToInt(item -> item.countProducts(productId))
                .sum();
    }

    public int countIngredients(Long ingredientId) {
        return Stream.concat(productItems.stream(), comboItems.stream())
                .mapToInt(item -> item.countIngredients(ingredientId))
                .sum();
    }


}


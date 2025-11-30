package ar.uba.fi.ingsoft1.product_example.cartComboItem;

import ar.uba.fi.ingsoft1.product_example.ComboProduct.ComboProduct;
import ar.uba.fi.ingsoft1.product_example.ProductIngredient.ProductIngredient;
import ar.uba.fi.ingsoft1.product_example.cart.Cart;
import ar.uba.fi.ingsoft1.product_example.combo.Combo;
import ar.uba.fi.ingsoft1.product_example.pricedEntity.PricedEntity;
import ar.uba.fi.ingsoft1.product_example.pricedItem.PricedItem;
import ar.uba.fi.ingsoft1.product_example.products.Product;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
public class CartComboItem implements PricedItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @EqualsAndHashCode.Include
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

    public PricedEntity getEntity() {
        return combo;
    }

    public Cart getCart() {
        return cart;
    }

    @Override
    public int countProducts(Long productId) {
        int total = 0;
        for (ComboProduct comboProduct : combo.getComboProducts()) {
            int units = comboProduct.getQuantity() * quantity;
            if (comboProduct.getProduct().getId().equals(productId)) {
                total += units;
            }
        }
        return total;
    }

    @Override
    public int countIngredients(Long ingredientId) {
        int total = 0;

        for (ComboProduct comboProduct : combo.getComboProducts()) {
            Product product = comboProduct.getProduct();
            int productUnits = comboProduct.getQuantity() * quantity;

            for (ProductIngredient productIngredient : product.getProductIngredients()) {
                if (productIngredient.getIngredient().getId().equals(ingredientId)) {
                    total += productIngredient.getQuantity() * productUnits;
                }
            }
        }

        return total;
    }

}

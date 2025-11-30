package ar.uba.fi.ingsoft1.product_example.cartProductItem;

import ar.uba.fi.ingsoft1.product_example.ProductIngredient.ProductIngredient;
import ar.uba.fi.ingsoft1.product_example.cart.Cart;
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
public class CartProductItem implements PricedItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @EqualsAndHashCode.Include
    private Long id;

    @ManyToOne
    @JoinColumn(name = "cart_id")
    private Cart cart;

    @ManyToOne
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    private Integer quantity;

    public CartProductItem(Cart cart, Product product, Integer quantity) {
        this.cart = cart;
        this.product = product;
        this.quantity = quantity;
    }

    public Cart getCart() {
        return cart;
    }

    public PricedEntity getEntity() {
        return product;
    }
    @Override
    public int countProducts(Long productId) {
        return product.getId().equals(productId) ? quantity : 0;
    }

    @Override
    public int countIngredients(Long ingredientId) {
        int total = 0;
        for (ProductIngredient productIngredient : product.getProductIngredients()) {
            if (productIngredient.getIngredient().getId().equals(ingredientId)) {
                total += productIngredient.getQuantity() * quantity;
            }
        }
        return total;
    }
}

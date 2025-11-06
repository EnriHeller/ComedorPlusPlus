package ar.uba.fi.ingsoft1.product_example.ProductIngredient;

import ar.uba.fi.ingsoft1.product_example.products.Product;
import ar.uba.fi.ingsoft1.product_example.ingredients.Ingredient;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductIngredient {

    @EmbeddedId
    private ProductIngredientPK id;

    @ManyToOne
    @MapsId("productId")
    private Product product;

    @ManyToOne
    @MapsId("ingredientId")
    private Ingredient ingredient;

    @Column(nullable = false)
    private Integer quantity;
}

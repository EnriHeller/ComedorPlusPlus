package ar.uba.fi.ingsoft1.product_example.cartComboItem;

import ar.uba.fi.ingsoft1.product_example.ComboProduct.ComboProduct;
import ar.uba.fi.ingsoft1.product_example.ComboProduct.ComboProductPK;
import ar.uba.fi.ingsoft1.product_example.ProductIngredient.ProductIngredient;
import ar.uba.fi.ingsoft1.product_example.ProductIngredient.ProductIngredientPK;
import ar.uba.fi.ingsoft1.product_example.cart.Cart;
import ar.uba.fi.ingsoft1.product_example.combo.Combo;
import ar.uba.fi.ingsoft1.product_example.ingredients.Ingredient;
import ar.uba.fi.ingsoft1.product_example.products.Product;
import org.junit.jupiter.api.Test;

import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;

class CartComboItemTest {

    @Test
    void countProducts_returnsCorrectTotal() {
        // Producto A id=1, Producto B id=2
        Product productA = new Product();
        productA.setId(1L);

        Product productB = new Product();
        productB.setId(2L);

        // ComboProduct: 2 unidades de A, 3 de B
        ComboProduct cpA = new ComboProduct();
        cpA.setId(new ComboProductPK(1L, 1L));
        cpA.setProduct(productA);
        cpA.setQuantity(2);

        ComboProduct cpB = new ComboProduct();
        cpA.setId(new ComboProductPK(1L, 2L));
        cpB.setProduct(productB);
        cpB.setQuantity(3);

        Combo combo = new Combo();
        combo.setComboProducts(Set.of(cpA, cpB));

        // CartComboItem quantity = 2
        CartComboItem item = new CartComboItem(null, combo, 2);

        // A: 2 (por combo) * 2 (cantidad en carrito) = 4
        assertEquals(4, item.countProducts(1L));

        // B: 3 * 2 = 6
        assertEquals(6, item.countProducts(2L));

        // Producto que no está -> 0
        assertEquals(0, item.countProducts(999L));
    }

    @Test
    void countIngredients_returnsCorrectTotal() {
        // Ingrediente X id=10, Y id=20
        Ingredient ingX = new Ingredient();
        ingX.setId(10L);

        Ingredient ingY = new Ingredient();
        ingY.setId(20L);

        // Producto A contiene:
        // X: 5 unidades
        // Y: 2 unidades
        ProductIngredient piAX = new ProductIngredient();
        piAX.setId(new ProductIngredientPK(1L, 10L));
        piAX.setIngredient(ingX);
        piAX.setQuantity(5);

        ProductIngredient piAY = new ProductIngredient();
        piAX.setId(new ProductIngredientPK(1L, 20L));
        piAY.setIngredient(ingY);
        piAY.setQuantity(2);

        Product productA = new Product();
        productA.setId(1L);
        productA.setProductIngredients(Set.of(piAX, piAY));

        // Producto B contiene:
        // X: 3 unidades
        ProductIngredient piBX = new ProductIngredient();
        piBX.setIngredient(ingX);
        piBX.setQuantity(3);

        Product productB = new Product();
        productB.setId(2L);
        productB.setProductIngredients(Set.of(piBX));

        // ComboProduct: 1 A + 2 B
        ComboProduct cpA = new ComboProduct();
        cpA.setId(new ComboProductPK(1L, 1L));
        cpA.setProduct(productA);
        cpA.setQuantity(1);

        ComboProduct cpB = new ComboProduct();
        cpB.setId(new ComboProductPK(1L, 2L));
        cpB.setProduct(productB);
        cpB.setQuantity(2);

        Combo combo = new Combo();
        combo.setComboProducts(Set.of(cpA, cpB));

        // CartComboItem quantity = 2
        CartComboItem item = new CartComboItem(null, combo, 2);

        // Ingrediente X:
        // A: 5 * 1 = 5 → por combo
        // B: 3 * 2 = 6 → por combo
        // Total por combo: 11
        // Total en carrito: 11 * 2 = 22
        assertEquals(22, item.countIngredients(10L));

        // Ingrediente Y:
        // A: 2 * 1 = 2 → por combo
        // B no tiene Y
        // Total por combo: 2
        // Total carrito: 2 * 2 = 4
        assertEquals(4, item.countIngredients(20L));

        // Ingrediente inexistente
        assertEquals(0, item.countIngredients(999L));
    }

    @Test
    void constructor_setsFieldsCorrectly() {
        Cart cart = new Cart();
        Combo combo = new Combo();

        CartComboItem item = new CartComboItem(cart, combo, 3);

        assertEquals(cart, item.getCart());
        assertEquals(combo, item.getCombo());
        assertEquals(3, item.getQuantity());
    }
}

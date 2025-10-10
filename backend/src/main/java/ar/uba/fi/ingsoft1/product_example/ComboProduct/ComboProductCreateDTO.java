package ar.uba.fi.ingsoft1.product_example.ComboProduct;

import ar.uba.fi.ingsoft1.product_example.combo.Combo;
import ar.uba.fi.ingsoft1.product_example.products.Product;
import lombok.NonNull;
import org.springframework.validation.annotation.Validated;

import java.util.function.LongFunction;

record ComboProductCreateDTO(
        @Validated @NonNull Integer quantity,
        long comboId,
        long productId
) {
    public ComboProduct asComboProduct(LongFunction<Combo> getCombo, LongFunction<Product> getProduct) {
        return new ComboProduct(getCombo.apply(comboId), getProduct.apply(productId), quantity);
    }
}

package ar.uba.fi.ingsoft1.product_example.products;

import lombok.NonNull;
import org.springframework.validation.annotation.Validated;

record ProductCreateDTO(
        @Validated @NonNull String name,
        @Validated @NonNull String description
) {
    public Product asProduct() {
        return new Product(name, description);
    }
}

package ar.uba.fi.ingsoft1.product_example.products;

import jakarta.validation.constraints.PositiveOrZero;
import java.util.Optional;

public record ProductUpdateDTO(
        Optional<String> name,
        Optional<@PositiveOrZero Integer> stock,
        Optional<String> photo,
        Optional<String> description,
        Optional<@PositiveOrZero Double> price,
        Optional<ProductType> type,
        Optional<String> photoUrl
) {
    public Product applyTo(Product product) {
        name.ifPresent(product::setName);
        stock.ifPresent(product::setStock);
        photo.ifPresent(product::setPhoto);
        description.ifPresent(product::setDescription);
        price.ifPresent(product::setPrice);
        type.ifPresent(product::setType);
        photoUrl.ifPresent(product::setPhotoUrl);
        return product;
    }
}

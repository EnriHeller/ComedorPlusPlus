package ar.uba.fi.ingsoft1.product_example.products;

import java.util.Optional;

record ProductUpdateDTO(
        Optional<String> name,
        Optional<String> description,
        Optional<Integer> price
) {
    public Product applyTo(Product product) {
        name.ifPresent(product::setName);
        description.ifPresent(product::setDescription);
        price.ifPresent(product::setPrice);
        return product;
    }
}


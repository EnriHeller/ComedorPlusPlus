package ar.uba.fi.ingsoft1.product_example.ComboProduct;

import ar.uba.fi.ingsoft1.product_example.products.Product;

record ComboProductDTO(
        long comboId,
        long productId,
        Integer quantity


) {
    public ComboProductDTO(ComboProduct comboProduct) {
        this(
                comboProduct.getCombo().getId(),
                comboProduct.getProduct().getId(),
                comboProduct.getQuantity()
        );
    }
}


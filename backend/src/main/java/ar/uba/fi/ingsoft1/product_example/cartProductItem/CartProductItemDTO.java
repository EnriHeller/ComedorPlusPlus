package ar.uba.fi.ingsoft1.product_example.cartProductItem;

import ar.uba.fi.ingsoft1.product_example.products.Product;

public record CartProductItemDTO(
        Long id,
        Long productId,
        String name,
        Double price,
        Integer quantity,
        Double subtotal
) {
    public CartProductItemDTO(CartProductItem entity) {
        this(
                entity.getId(),
                entity.getProduct().getId(),
                getProductName(entity.getProduct()),
                getProductPrice(entity.getProduct()),
                entity.getQuantity(),
                entity.getSubtotal()
        );
    }

    private static String getProductName(Product product) {
        return product.getName();
    }

    private static Double getProductPrice(Product product) {
        return product.getPrice();
    }
}


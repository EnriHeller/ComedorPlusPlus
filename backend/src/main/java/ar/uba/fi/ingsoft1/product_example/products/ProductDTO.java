package ar.uba.fi.ingsoft1.product_example.products;

public record ProductDTO(
        long id,
        String name,
        Integer stock,
        String photo,
        String description,
        Double price,
        ProductType type,
        String photoUrl
) {
    public ProductDTO(Product product) {
        this(
                product.getId(),
                product.getName(),
                product.getStock(),
                product.getPhoto(),
                product.getDescription(),
                product.getPrice(),
                product.getType(),
                product.getPhotoUrl()
        );
    }
}

package ar.uba.fi.ingsoft1.product_example.products;

public record ProductSearchDTO(
    String name,
    Integer minPrice,
    Integer maxPrice
) {}

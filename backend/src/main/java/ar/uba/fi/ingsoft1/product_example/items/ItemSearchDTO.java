package ar.uba.fi.ingsoft1.product_example.items;


public record ItemSearchDTO(
        String name,
        Double minPrice,
        Double maxPrice,
        String sort,
        ItemType type
) {}

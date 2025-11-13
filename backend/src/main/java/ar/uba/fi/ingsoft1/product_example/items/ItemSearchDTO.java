package ar.uba.fi.ingsoft1.product_example.items;
import ar.uba.fi.ingsoft1.product_example.promotions.model.ItemType;

public record ItemSearchDTO(
        String name,
        Double minPrice,
        Double maxPrice,
        String sort,
        ItemType type
) {}

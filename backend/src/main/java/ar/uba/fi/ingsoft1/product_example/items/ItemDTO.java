package ar.uba.fi.ingsoft1.product_example.items;

import ar.uba.fi.ingsoft1.product_example.combo.Combo;
import ar.uba.fi.ingsoft1.product_example.products.Product;
import ar.uba.fi.ingsoft1.product_example.products.ProductType;

public record ItemDTO(
        Long id,
        String name,
        Double price,
        String description,
        String photoUrl,
        String photo,
        ItemType itemType,
        ProductType type
) {
    public static ItemDTO fromProduct(Product p) {
        return new ItemDTO(p.getId(), p.getName(), p.getPrice(), p.getDescription(), p.getPhotoUrl(), p.getPhoto(), ItemType.PRODUCT, p.getType());
    }

    public static ItemDTO fromCombo(Combo c) {
        return new ItemDTO(c.getId(), c.getName(), c.getPrice(), c.getDescription(), c.getPhotoUrl(), c.getPhoto(), ItemType.COMBO, null);
    }
}

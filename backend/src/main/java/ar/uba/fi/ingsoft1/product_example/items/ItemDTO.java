package ar.uba.fi.ingsoft1.product_example.items;
import ar.uba.fi.ingsoft1.product_example.combo.Combo;
import ar.uba.fi.ingsoft1.product_example.products.Product;
import ar.uba.fi.ingsoft1.product_example.products.ProductType;
import ar.uba.fi.ingsoft1.product_example.promotions.PromotionSummaryDTO;
import ar.uba.fi.ingsoft1.product_example.promotions.model.ItemType;
import java.util.List;

public record ItemDTO(
        Long id,
        String name,
        Double price,
        String description,
        String photoUrl,
        String photo,
        ItemType itemType,
        ProductType type,
        List<PromotionSummaryDTO> promotions
) {
    public ItemDTO(
            Long id,
            String name,
            Double price,
            String description,
            String photoUrl,
            String photo,
            ItemType itemType,
            ProductType type,
            List<PromotionSummaryDTO> promotions
    ) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.description = description;
        this.photoUrl = photoUrl;
        this.photo = photo;
        this.itemType = itemType;
        this.type = type;
        this.promotions = promotions;
    }

    public static ItemDTO fromProduct(Product p) {
        return new ItemDTO(p.getId(), p.getName(), p.getPrice(), p.getDescription(), p.getPhotoUrl(), p.getPhoto(), ItemType.PRODUCT, p.getType(), null);
    }

    public static ItemDTO fromCombo(Combo c) {
        return new ItemDTO(c.getId(), c.getName(), c.getPrice(), c.getDescription(), c.getPhotoUrl(), c.getPhoto(), ItemType.COMBO, null, null);
    }

    public ItemDTO withPromotions(List<PromotionSummaryDTO> promotions) {
        return new ItemDTO(
                this.id,
                this.name,
                this.price,
                this.description,
                this.photoUrl,
                this.photo,
                this.itemType,
                this.type,
                promotions
        );
    }

}

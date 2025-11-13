package ar.uba.fi.ingsoft1.product_example.items;

import ar.uba.fi.ingsoft1.product_example.pricedEntity.PricedEntity;
import ar.uba.fi.ingsoft1.product_example.promotions.model.ItemType;
import ar.uba.fi.ingsoft1.product_example.tag.Tag;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Set;

@MappedSuperclass
@Data
@NoArgsConstructor
public abstract class Item implements PricedEntity {

    @Id
    @GeneratedValue
    private Long id;

    private String name;
    private String description;
    private Double price;

    @Lob
    @Basic(fetch = FetchType.LAZY)
    private String photo;

    private String photoUrl;

    public abstract Set<Tag> getTags();

    public void addTag(Tag tag) {
        getTags().add(tag);
    }

    public void removeTag(Tag tag) {
        getTags().remove(tag);
    }

    public boolean matchesName(String filter) {
        return name != null && name.toLowerCase().contains(filter.toLowerCase());
    }

    public abstract ItemType getItemType();

    public Item(String name, String description, Double price, String photo, String photoUrl) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.photo = photo;
        this.photoUrl = photoUrl;
    }
}
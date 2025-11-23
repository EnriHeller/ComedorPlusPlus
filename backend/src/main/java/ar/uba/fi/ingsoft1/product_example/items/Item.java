package ar.uba.fi.ingsoft1.product_example.items;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Set;

import ar.uba.fi.ingsoft1.product_example.pricedEntity.PricedEntity;
import ar.uba.fi.ingsoft1.product_example.promotions.PromotionSummaryDTO;
import ar.uba.fi.ingsoft1.product_example.promotions.model.ItemType;
import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionItems;
import ar.uba.fi.ingsoft1.product_example.tag.Tag;
import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.MappedSuperclass;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@MappedSuperclass
@Data
@NoArgsConstructor
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
public abstract class Item implements PricedEntity {

    @Id
    @GeneratedValue
    @EqualsAndHashCode.Include
    private Long id;

    private String name;
    private String description;
    private Double price;

    @Basic(fetch = FetchType.LAZY)
    @Column(columnDefinition = "TEXT")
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

    public List<PromotionSummaryDTO> collectTagPromotions(List<PromotionItems> tagPromos) {
        return tagPromos.stream()
                .filter(p -> this.getTags().stream().anyMatch(t -> t.getId().equals(p.getItemId())))
                .map(p -> new PromotionSummaryDTO(p.getPromotion().getName(), p.getPromotion().isExpired()))
                .distinct()
                .toList();
    }

    public List<PromotionSummaryDTO> collectPromotions(
            Map<Long, List<PromotionSummaryDTO>> directPromos,
            List<PromotionItems> tagPromos) {
        List<PromotionSummaryDTO> promos = new ArrayList<>();
        promos.addAll(directPromos.getOrDefault(getId(), List.of()));
        promos.addAll(collectTagPromotions(tagPromos));
        return promos.stream().distinct().toList();
    }

    public abstract ItemDTO toDTOWithPromotions(
            Map<Long, List<PromotionSummaryDTO>> directPromos,
            List<PromotionItems> tagPromos);

    public boolean matchesFilter(ItemSearchDTO filter) {
        if (filter == null)
            return true;

        boolean matchesName = filter.name() == null || this.matchesName(filter.name());
        boolean matchesMinPrice = filter.minPrice() == null || this.getPrice() >= filter.minPrice();
        boolean matchesMaxPrice = filter.maxPrice() == null || this.getPrice() <= filter.maxPrice();
        boolean matchesType = filter.type() == null || filter.type() == getItemType();
        boolean matchesCategories = filter.categories() == null || filter.categories().isEmpty() ||
                this.getTags().stream().anyMatch(t -> filter.categories().contains(t.getId()));

        return matchesName && matchesMinPrice && matchesMaxPrice && matchesType && matchesCategories;
    }
}
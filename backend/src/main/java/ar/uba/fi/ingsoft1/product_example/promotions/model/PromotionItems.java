package ar.uba.fi.ingsoft1.product_example.promotions.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PromotionItems {
    @Id
    @GeneratedValue
    private Long id;

    @ManyToOne
    @JoinColumn(name = "promo_id")
    @JsonIgnore
    private Promotion promotion;
    private Long itemId;

    @Enumerated(EnumType.STRING)
    private ItemType itemType;

    public PromotionItems(Promotion promotion, Long itemId, ItemType itemType) {
        this.promotion = promotion;
        this.itemId = itemId;
        this.itemType = itemType;
    }
}

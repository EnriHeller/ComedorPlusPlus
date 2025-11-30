package ar.uba.fi.ingsoft1.product_example.promotions.model;

import java.util.ArrayList;
import java.util.List;

import ar.uba.fi.ingsoft1.product_example.promotions.expirations.Expiration;
import ar.uba.fi.ingsoft1.product_example.promotions.expirations.ExpirationType;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.PostLoad;
import jakarta.persistence.Transient;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Promotion {

    @Id
    @GeneratedValue
    private Long id;
    private String name;
    private String description;
    private PromotionType type;
    private String params;

    @Enumerated(EnumType.STRING)
    private ExpirationType expirationType;
    private String expirationValue;

    @Column(columnDefinition = "TEXT")
    private String photo;
    private String photoUrl;

    @OneToMany(mappedBy = "promotion", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<PromotionItems> items = new ArrayList<>();

    @Transient
    private Expiration expiration;

    @PostLoad
    public void postLoad() {
        if (expirationType != null && expirationValue != null) {
            this.expiration = expirationType.build(expirationValue);
        }
    }

    public boolean isExpired() {
        return expiration != null && expiration.isExpired();
    }

    public Promotion(String name, String description, PromotionType type, String params, ExpirationType expirationType,
            String expirationValue, String photo, String photoUrl) {
        this.name = name;
        this.description = description;
        this.type = type;
        this.params = params;
        this.expirationType = expirationType;
        this.expirationValue = expirationValue;
        this.photo = photo;
        this.photoUrl = photoUrl;
        this.expiration = this.expirationType.build(expirationValue);
    }

    @Transient
    public PromotionsStrategy getStrategy() {
        if (type == null)
            return null;

        switch (type) {
            case DISCOUNT :
                return new Discount(params);
            case NXM :
                return new NxM(params);
            case GIFT :
                return new FreeItem(params);
            case ORDER_TOTAL_DISCOUNT :
                return new OrderTotalDiscount(params);
            case FIUBADISCOUNT :
                return new FiubaDiscount(params);
            default :
                throw new IllegalStateException("Unknown promotion type: " + type);
        }
    }

}

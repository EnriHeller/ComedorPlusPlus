package ar.uba.fi.ingsoft1.product_example.promotions.model;

import ar.uba.fi.ingsoft1.product_example.promotions.expirations.Expiration;
import ar.uba.fi.ingsoft1.product_example.promotions.expirations.ExpirationType;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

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

    public Promotion(String name, String description, PromotionType type, String params, ExpirationType expirationType, String expirationValue, String photo, String photoUrl) {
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
        if (type == null) return null;

        switch (type) {
            case DISCOUNT: return new Discount(params);
            case NXM:      return new NxM(params);
            case GIFT:     return new FreeItem(params);
            default: throw new IllegalStateException("Unknown promotion type: " + type);
        }
    }

}

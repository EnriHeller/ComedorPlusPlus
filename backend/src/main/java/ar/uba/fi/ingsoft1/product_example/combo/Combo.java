package ar.uba.fi.ingsoft1.product_example.combo;

import ar.uba.fi.ingsoft1.product_example.ComboProduct.ComboProduct;
import ar.uba.fi.ingsoft1.product_example.OrderCombo.OrderCombo;
import ar.uba.fi.ingsoft1.product_example.pricedEntity.PricedEntity;
import ar.uba.fi.ingsoft1.product_example.tag.Tag;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.HashSet;
import java.util.Set;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Combo implements PricedEntity {
    @Id
    @GeneratedValue
    private Long id;

    @Column(nullable = false)
    private String name;
    
    @Column(nullable = true)
    private String description;
    private Double price;
    @Lob
    @Basic(fetch = FetchType.LAZY)
    private String photo;
    private String photoUrl;

    @OneToMany(mappedBy = "combo", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<ComboProduct> comboProducts = new HashSet<>();

    @OneToMany(mappedBy = "combo", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<OrderCombo> orderCombo = new HashSet<>();

    @ManyToMany
    @JoinTable(
            name = "combo_tag",
            joinColumns = @JoinColumn(name = "combo_id"),
            inverseJoinColumns = @JoinColumn(name = "tag_id")
    )
    private Set<Tag> tags = new HashSet<>();

    public Combo(String name, String description, Double price, String photo, String photoUrl) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.photo = photo;
        this.photoUrl = photoUrl;
    }

    public void addTag(Tag tag) {
        tags.add(tag);
    }

    public void removeTag(Tag tag) {
        tags.remove(tag);
    }
}


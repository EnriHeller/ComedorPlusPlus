package ar.uba.fi.ingsoft1.product_example.combo;

import ar.uba.fi.ingsoft1.product_example.ComboProduct.ComboProduct;
import ar.uba.fi.ingsoft1.product_example.OrderCombo.OrderCombo;
import ar.uba.fi.ingsoft1.product_example.items.Item;
import ar.uba.fi.ingsoft1.product_example.promotions.model.ItemType;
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
public class Combo extends Item {

    @OneToMany(mappedBy = "combo", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<ComboProduct> comboProducts = new HashSet<>();

    @OneToMany(mappedBy = "combo", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<OrderCombo> orderCombo = new HashSet<>();

    @Override
    public ItemType getItemType() {
        return ItemType.COMBO;
    }

    @ManyToMany
    @JoinTable(
            name = "combo_tag",
            joinColumns = @JoinColumn(name = "combo_id"),
            inverseJoinColumns = @JoinColumn(name = "tag_id")
    )
    private Set<Tag> tags = new HashSet<>();

    public Combo(String name, String description, Double price, String photo, String photoUrl) {
        super(name, description, price, photo, photoUrl);
    }
}


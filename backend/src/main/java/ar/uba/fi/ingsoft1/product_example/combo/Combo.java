package ar.uba.fi.ingsoft1.product_example.combo;

import ar.uba.fi.ingsoft1.product_example.ComboProduct.ComboProduct;
import ar.uba.fi.ingsoft1.product_example.OrderCombo.OrderCombo;
import ar.uba.fi.ingsoft1.product_example.items.Item;
import ar.uba.fi.ingsoft1.product_example.items.ItemDTO;
import ar.uba.fi.ingsoft1.product_example.promotions.PromotionSummaryDTO;
import ar.uba.fi.ingsoft1.product_example.promotions.model.ItemType;
import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionItems;
import ar.uba.fi.ingsoft1.product_example.tag.Tag;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import java.util.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class Combo extends Item {

    @OneToMany(mappedBy = "combo", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<ComboProduct> comboProducts = new HashSet<>();

    @OneToMany(mappedBy = "combo", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<OrderCombo> orderCombo = new HashSet<>();

    @Override
    public ItemType getItemType() {
        return ItemType.COMBO;
    }

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(name = "combo_tag", joinColumns = @JoinColumn(name = "combo_id"), inverseJoinColumns = @JoinColumn(name = "tag_id"))
    private Set<Tag> tags = new HashSet<>();

    public Combo(String name, String description, Double price, String photo, String photoUrl) {
        super(name, description, price, photo, photoUrl);
    }

    @Override
    public ItemDTO toDTOWithPromotions(Map<Long, List<PromotionSummaryDTO>> directPromos,
            List<PromotionItems> tagPromos) {
        List<PromotionSummaryDTO> allPromos = collectPromotions(directPromos, tagPromos);
        return ItemDTO.fromCombo(this).withPromotions(allPromos);
    }
    @Transient
    public int getStock() {
        if (comboProducts == null || comboProducts.isEmpty()) {
            return 0;
        }
        return comboProducts.stream().mapToInt(comboProduct -> {
            var product = comboProduct.getProduct();
            if (product.getStock() == null)
                return 0;
            return product.getStock() / comboProduct.getQuantity();
        }).min().orElse(0);
    }

}

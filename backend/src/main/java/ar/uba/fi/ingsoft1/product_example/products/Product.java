package ar.uba.fi.ingsoft1.product_example.products;

import ar.uba.fi.ingsoft1.product_example.ComboProduct.ComboProduct;
import ar.uba.fi.ingsoft1.product_example.OrderProduct.OrderProduct;
import ar.uba.fi.ingsoft1.product_example.ProductIngredient.ProductIngredient;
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
@AllArgsConstructor
@NoArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class Product extends Item {

    private Integer stock;

    @Enumerated(EnumType.STRING)
    private ProductType type;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<ComboProduct> comboProducts = new HashSet<>();

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<ProductIngredient> productIngredients = new HashSet<>();

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<OrderProduct> orderProduct = new HashSet<>();

    @Override
    public ItemType getItemType() {
        return ItemType.PRODUCT;
    }

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(name = "product_tag", joinColumns = @JoinColumn(name = "product_id"), inverseJoinColumns = @JoinColumn(name = "tag_id"))
    private Set<Tag> tags = new HashSet<>();

    public Product(String name, Integer stock, String photo, String description, Double price, ProductType type,
            String photoUrl) {
        super(name, description, price, photo, photoUrl);
        this.stock = stock;
        this.type = type;
    }

    @Override
    public ItemDTO toDTOWithPromotions(Map<Long, List<PromotionSummaryDTO>> directPromos,
            List<PromotionItems> tagPromos) {
        List<PromotionSummaryDTO> allPromos = collectPromotions(directPromos, tagPromos);
        return ItemDTO.fromProduct(this).withPromotions(allPromos);
    }

    public Integer getStock() {
        if (this.type == ProductType.READY) {
            return stock == null ? 0 : stock;
        }
        if (productIngredients == null || productIngredients.isEmpty()) {
            return stock == null ? 0 : stock;
        }
        return productIngredients.stream().mapToInt(pi -> pi.getIngredient().getQuantity() / pi.getQuantity()).min()
                .orElse(0);
    }

}

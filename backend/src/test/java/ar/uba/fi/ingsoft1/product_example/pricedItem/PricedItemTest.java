package ar.uba.fi.ingsoft1.product_example.pricedItem;

import ar.uba.fi.ingsoft1.product_example.cart.Cart;
import ar.uba.fi.ingsoft1.product_example.items.Item;
import ar.uba.fi.ingsoft1.product_example.items.ItemDTO;
import ar.uba.fi.ingsoft1.product_example.promotions.PromotionSummaryDTO;
import ar.uba.fi.ingsoft1.product_example.promotions.expirations.ExpirationType;
import ar.uba.fi.ingsoft1.product_example.promotions.model.*;
import ar.uba.fi.ingsoft1.product_example.tag.Tag;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.*;

class PricedItemTest {

    static class TestItem extends Item {
        private Set<Tag> tags;
        private ItemType type = ItemType.PRODUCT;

        public TestItem(Long id, double price, Set<Tag> tags) {
            this.setId(id);
            this.setPrice(price);
            this.tags = tags;
        }

        @Override
        public Set<Tag> getTags() {
            return tags;
        }
        @Override
        public ItemType getItemType() {
            return type;
        }

        @Override
        public ItemDTO toDTOWithPromotions(java.util.Map<Long, List<PromotionSummaryDTO>> directPromos,
                List<PromotionItems> tagPromos) {
            return null;
        }
    }

    static class TestPricedItem implements PricedItem {
        Long id;
        Item entity;
        int qty;

        public TestPricedItem(Item e, int q) {
            this.id = e.getId();
            this.entity = e;
            this.qty = q;
        }

        @Override
        public Long getId() {
            return id;
        }
        @Override
        public Item getEntity() {
            return entity;
        }
        @Override
        public Integer getQuantity() {
            return qty;
        }
        @Override
        public int countIngredients(Long id) {
            return 0;
        }
        @Override
        public int countProducts(Long id) {
            return 0;
        }

        public Cart getCart() {
            return null;
        }
    }

    @Test
    void getSubtotal_discountPromotionApplies() {
        Item item = new TestItem(1L, 100.0, Set.of());
        PricedItem priced = new TestPricedItem(item, 2);

        Promotion promo = new Promotion();
        promo.setType(PromotionType.DISCOUNT);
        promo.setParams("20");
        promo.setExpirationType(ExpirationType.DAY);
        promo.setExpirationValue("WEDNESDAY");

        promo.setItems(List.of(new PromotionItems(promo, 1L, ItemType.PRODUCT)));

        List<Promotion> promos = List.of(promo);

        double result = priced.getSubtotal(List.of(priced), promos);

        assertEquals(160.0, result);
    }

    @Test
    void getSubtotal_promotionDoesNotApply() {
        Item item = new TestItem(1L, 100.0, Set.of());
        PricedItem priced = new TestPricedItem(item, 1);

        Promotion promo = new Promotion();
        promo.setType(PromotionType.DISCOUNT);
        promo.setParams("0.50");
        promo.setExpirationType(ExpirationType.HOUR);
        promo.setExpirationValue("X");

        promo.setItems(List.of(new PromotionItems(promo, 99L, ItemType.PRODUCT)));

        double result = priced.getSubtotal(List.of(priced), List.of(promo));

        assertEquals(100.0, result);
    }

    @Test
    void getSubtotal_tagPromotionApplies() {
        Tag tag = new Tag();
        tag.setId(77L);

        Item item = new TestItem(1L, 50.0, Set.of(tag));
        PricedItem priced = new TestPricedItem(item, 2);

        Promotion promo = new Promotion();
        promo.setType(PromotionType.DISCOUNT);
        promo.setParams("10");
        promo.setExpirationType(ExpirationType.HOUR);
        promo.setExpirationValue("10:10,10:30");

        promo.setItems(List.of(new PromotionItems(promo, 77L, ItemType.TAG)));

        double result = priced.getSubtotal(List.of(priced), List.of(promo));

        assertEquals(90.0, result);
    }

    @Test
    void getSubtotal_expiredPromotionIgnored() {
        Item item = new TestItem(1L, 100.0, Set.of());
        PricedItem priced = new TestPricedItem(item, 1);

        Promotion promo = new Promotion();
        promo.setType(PromotionType.DISCOUNT);
        promo.setParams("50");
        promo.setExpirationType(ExpirationType.DATE);
        promo.setExpirationValue("2024-12-12 00:00:00");

        promo.postLoad();

        double result = priced.getSubtotal(List.of(priced), List.of(promo));

        assertEquals(100.0, result);
    }
}

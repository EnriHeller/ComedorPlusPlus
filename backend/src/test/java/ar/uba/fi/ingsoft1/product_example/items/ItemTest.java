package ar.uba.fi.ingsoft1.product_example.items;

import ar.uba.fi.ingsoft1.product_example.promotions.PromotionSummaryDTO;
import ar.uba.fi.ingsoft1.product_example.promotions.expirations.Expiration;
import ar.uba.fi.ingsoft1.product_example.promotions.model.ItemType;
import ar.uba.fi.ingsoft1.product_example.promotions.model.Promotion;
import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionItems;
import ar.uba.fi.ingsoft1.product_example.tag.Tag;
import org.junit.jupiter.api.Test;

import java.util.*;

import static org.junit.jupiter.api.Assertions.*;

class ItemTest {

    static class TestItem extends Item {

        private Set<Tag> tags = new HashSet<>();
        private ItemType type;

        public TestItem(Long id, String name, Double price, ItemType type) {
            setId(id);
            setName(name);
            setPrice(price);
            this.type = type;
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
        public ItemDTO toDTOWithPromotions(Map<Long, List<PromotionSummaryDTO>> directPromos, List<PromotionItems> tagPromos) {
            return null;
        }
    }

    @Test
    void matchesName_trueWhenContainsIgnoringCase() {
        Item item = new TestItem(1L, "Coca Cola", 100.0, ItemType.PRODUCT);
        assertTrue(item.matchesName("cOcA"));
    }

    @Test
    void matchesName_falseWhenDoesNotMatch() {
        Item item = new TestItem(1L, "Coca Cola", 100.0, ItemType.PRODUCT);
        assertFalse(item.matchesName("Pepsi"));
    }

    @Test
    void matchesFilter_allCriteriaMatch_returnsTrue() {
        TestItem item = new TestItem(1L, "Hamburguesa", 500.0, ItemType.PRODUCT);

        Tag tag = new Tag();
        tag.setId(10L);
        item.getTags().add(tag);

        ItemSearchDTO filter = new ItemSearchDTO(
                "ham",
                100.0,
                600.0,
                null,
                ItemType.PRODUCT,
                List.of(10L)
        );

        assertTrue(item.matchesFilter(filter));
    }

    @Test
    void matchesFilter_priceTooLow_returnsFalse() {
        TestItem item = new TestItem(1L, "Hamburguesa", 500.0, ItemType.PRODUCT);

        ItemSearchDTO filter = new ItemSearchDTO(
                null,
                600.0,
                null,
                null,
                null,
                List.of()
        );

        assertFalse(item.matchesFilter(filter));
    }

    @Test
    void matchesFilter_wrongTag_returnsFalse() {
        TestItem item = new TestItem(1L, "Hamburguesa", 500.0, ItemType.PRODUCT);

        Tag tag = new Tag();
        tag.setId(1L);
        item.getTags().add(tag);

        ItemSearchDTO filter = new ItemSearchDTO(
                null,
                null,
                null,
                null,
                null,
                List.of(999L)
        );

        assertFalse(item.matchesFilter(filter));
    }

    @Test
    void collectTagPromotions_returnsOnlyMatchingPromotions() {
        TestItem item = new TestItem(1L, "Combo", 800.0, ItemType.COMBO);

        Tag tag = new Tag();
        tag.setId(20L);
        item.getTags().add(tag);

        Promotion promo = new Promotion();
        promo.setName("Promo Tag");

        PromotionItems pi = new PromotionItems(promo, 20L, ItemType.COMBO);

        List<PromotionSummaryDTO> result = item.collectTagPromotions(List.of(pi));

        assertEquals(1, result.size());
        assertEquals("Promo Tag", result.get(0).name());
    }

    @Test
    void collectPromotions_combinesDirectAndTagPromotions() {
        TestItem item = new TestItem(1L, "Pizza", 1000.0, ItemType.PRODUCT);

        Tag tag = new Tag();
        tag.setId(5L);
        item.getTags().add(tag);

        Promotion promoTag = new Promotion();
        promoTag.setName("TagPromo");

        PromotionItems pi = new PromotionItems(promoTag, 5L, ItemType.PRODUCT);

        PromotionSummaryDTO directPromo = new PromotionSummaryDTO("DirectPromo", false);

        Map<Long, List<PromotionSummaryDTO>> directMap = Map.of(
                1L, List.of(directPromo)
        );

        List<PromotionSummaryDTO> result = item.collectPromotions(directMap, List.of(pi));

        assertEquals(2, result.size());
        assertTrue(result.stream().anyMatch(p -> p.name().equals("DirectPromo")));
        assertTrue(result.stream().anyMatch(p -> p.name().equals("TagPromo")));
    }
}

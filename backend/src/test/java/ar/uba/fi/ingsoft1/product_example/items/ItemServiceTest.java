package ar.uba.fi.ingsoft1.product_example.items;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

import ar.uba.fi.ingsoft1.product_example.combo.Combo;
import ar.uba.fi.ingsoft1.product_example.combo.ComboRepository;
import ar.uba.fi.ingsoft1.product_example.products.Product;
import ar.uba.fi.ingsoft1.product_example.products.ProductRepository;
import ar.uba.fi.ingsoft1.product_example.products.ProductType;
import ar.uba.fi.ingsoft1.product_example.promotions.model.ItemType;
import ar.uba.fi.ingsoft1.product_example.promotions.model.Promotion;
import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionItems;
import ar.uba.fi.ingsoft1.product_example.promotions.promotionItems.PromotionItemsRepository;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

class ItemServiceTest {

    private ProductRepository productRepository;
    private ComboRepository comboRepository;
    private PromotionItemsRepository promotionItemsRepository;

    private ItemService itemService;

    @BeforeEach
    void setup() {
        productRepository = mock(ProductRepository.class);
        comboRepository = mock(ComboRepository.class);
        promotionItemsRepository = mock(PromotionItemsRepository.class);

        itemService = new ItemService(productRepository, comboRepository, promotionItemsRepository);
    }

    private Product mockProduct(long id, String name, double price) {
        Product p = mock(Product.class);
        when(p.getId()).thenReturn(id);
        when(p.getName()).thenReturn(name);
        when(p.getPrice()).thenReturn(price);
        when(p.getItemType()).thenReturn(ItemType.PRODUCT);
        when(p.matchesFilter(any())).thenReturn(true);

        when(p.toDTOWithPromotions(any(), any()))
                .thenReturn(new ItemDTO(id, name, price, "", "", "", ItemType.PRODUCT, ProductType.READY, List.of(), 0));
        return p;
    }

    private Combo mockCombo(long id, String name, double price) {
        Combo c = mock(Combo.class);
        when(c.getId()).thenReturn(id);
        when(c.getName()).thenReturn(name);
        when(c.getPrice()).thenReturn(price);
        when(c.getItemType()).thenReturn(ItemType.COMBO);
        when(c.matchesFilter(any())).thenReturn(true);
        when(c.toDTOWithPromotions(any(), any()))
                .thenReturn(new ItemDTO(id, name, price, "", "", "", ItemType.COMBO, ProductType.READY, List.of(), 0));
        return c;
    }

    private PromotionItems promo(long itemId, ItemType type, String promoName, boolean expired) {
        Promotion p = mock(Promotion.class);
        when(p.getName()).thenReturn(promoName);
        when(p.isExpired()).thenReturn(expired);

        PromotionItems pi = mock(PromotionItems.class);
        when(pi.getItemId()).thenReturn(itemId);
        when(pi.getItemType()).thenReturn(type);
        when(pi.getPromotion()).thenReturn(p);

        return pi;
    }

    @Test
    void getItems_returnsProductsAndCombos_withDirectPromos() {
        Product p1 = mockProduct(1L, "Café", 100);
        Combo c1 = mockCombo(2L, "Combo Desayuno", 150);

        when(productRepository.findAllWithIngredients()).thenReturn(List.of(p1));
        when(comboRepository.findAllWithProducts()).thenReturn(List.of(c1));

        PromotionItems prodPromo = promo(1L, ItemType.PRODUCT, "Promo Café", false);
        PromotionItems comboPromo = promo(2L, ItemType.COMBO, "Promo Combo", true);
        PromotionItems tagPromo = promo(99L, ItemType.TAG, "Promo TAG", false);

        when(promotionItemsRepository.findByItemType(ItemType.PRODUCT))
                .thenReturn(List.of(prodPromo));

        when(promotionItemsRepository.findByItemType(ItemType.COMBO))
                .thenReturn(List.of(comboPromo));

        when(promotionItemsRepository.findByItemType(ItemType.TAG))
                .thenReturn(List.of(tagPromo));

        ItemSearchDTO filter = new ItemSearchDTO(null, null, null, null, null, null);

        List<ItemDTO> result = itemService.getItems(filter);

        assertEquals(2, result.size());
        assertEquals(
                Set.of(1L, 2L),
                result.stream().map(ItemDTO::id).collect(Collectors.toSet())
        );
    }

    @Test
    void getItems_sortsByPriceAsc() {
        Product p1 = mockProduct(1L, "A", 300);
        Product p2 = mockProduct(2L, "B", 100);

        when(productRepository.findAllWithIngredients()).thenReturn(List.of(p1, p2));
        when(comboRepository.findAllWithProducts()).thenReturn(List.of());

        when(promotionItemsRepository.findByItemType(any())).thenReturn(List.of());
        when(promotionItemsRepository.findByItemType(ItemType.TAG)).thenReturn(List.of());

        ItemSearchDTO filter = new ItemSearchDTO(null, null, null, "price_asc", null, null);

        List<ItemDTO> result = itemService.getItems(filter);

        assertEquals(2L, result.get(0).id());
        assertEquals(1L, result.get(1).id());
    }

    @Test
    void getItems_sortsByPriceDesc() {
        Product p1 = mockProduct(1L, "A", 300);
        Product p2 = mockProduct(2L, "B", 100);

        when(productRepository.findAllWithIngredients()).thenReturn(List.of(p1, p2));
        when(comboRepository.findAllWithProducts()).thenReturn(List.of());

        when(promotionItemsRepository.findByItemType(any())).thenReturn(List.of());
        when(promotionItemsRepository.findByItemType(ItemType.TAG)).thenReturn(List.of());

        ItemSearchDTO filter = new ItemSearchDTO(null, null, null, "price_desc", null, null);

        List<ItemDTO> result = itemService.getItems(filter);

        assertEquals(1L, result.get(0).id());
        assertEquals(2L, result.get(1).id());
    }

    @Test
    void getItems_sortsByNameAsc() {
        Product p1 = mockProduct(1L, "A", 300);
        Product p2 = mockProduct(2L, "B", 100);

        when(productRepository.findAllWithIngredients()).thenReturn(List.of(p1, p2));
        when(comboRepository.findAllWithProducts()).thenReturn(List.of());

        when(promotionItemsRepository.findByItemType(any())).thenReturn(List.of());
        when(promotionItemsRepository.findByItemType(ItemType.TAG)).thenReturn(List.of());

        ItemSearchDTO filter = new ItemSearchDTO(null, null, null, "name_asc", null, null);

        List<ItemDTO> result = itemService.getItems(filter);

        assertEquals(1L, result.get(0).id());
        assertEquals(2L, result.get(1).id());
    }

    @Test
    void getItems_sortsByNameDesc() {
        Product p1 = mockProduct(1L, "A", 300);
        Product p2 = mockProduct(2L, "B", 100);

        when(productRepository.findAllWithIngredients()).thenReturn(List.of(p1, p2));
        when(comboRepository.findAllWithProducts()).thenReturn(List.of());

        when(promotionItemsRepository.findByItemType(any())).thenReturn(List.of());
        when(promotionItemsRepository.findByItemType(ItemType.TAG)).thenReturn(List.of());

        ItemSearchDTO filter = new ItemSearchDTO(null, null, null, "name_desc", null, null);

        List<ItemDTO> result = itemService.getItems(filter);

        assertEquals(2L, result.get(0).id());
        assertEquals(1L, result.get(1).id());
    }

    @Test
    void getItems_appliesFilterOnItems() {
        Product p1 = mockProduct(1L, "Match", 100);
        Product p2 = mockProduct(2L, "NoMatch", 200);

        when(p1.matchesFilter(any())).thenReturn(true);
        when(p2.matchesFilter(any())).thenReturn(false);

        when(productRepository.findAllWithIngredients()).thenReturn(List.of(p1, p2));
        when(comboRepository.findAllWithProducts()).thenReturn(List.of());

        when(promotionItemsRepository.findByItemType(any())).thenReturn(List.of());
        when(promotionItemsRepository.findByItemType(ItemType.TAG)).thenReturn(List.of());

        ItemSearchDTO filter = new ItemSearchDTO("Match", null, null, null, null, null);

        List<ItemDTO> result = itemService.getItems(filter);

        assertEquals(1, result.size());
        assertEquals(1L, result.get(0).id());
    }
}

package ar.uba.fi.ingsoft1.product_example.items;

import ar.uba.fi.ingsoft1.product_example.combo.Combo;
import ar.uba.fi.ingsoft1.product_example.combo.ComboRepository;
import ar.uba.fi.ingsoft1.product_example.products.Product;
import ar.uba.fi.ingsoft1.product_example.products.ProductRepository;
import ar.uba.fi.ingsoft1.product_example.promotions.PromotionSummaryDTO;
import ar.uba.fi.ingsoft1.product_example.promotions.model.ItemType;
import ar.uba.fi.ingsoft1.product_example.promotions.promotionItems.PromotionItemsRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;
import java.util.stream.Stream;

@Service
@RequiredArgsConstructor
public class ItemService {
    private final ProductRepository productRepository;
    private final ComboRepository comboRepository;
    private final PromotionItemsRepository promotionItemsRepository;

    public List<ItemDTO> getItems(ItemSearchDTO filter) {
        Map<Long, List<PromotionSummaryDTO>> productDirectPromos = promotionItemsRepository
                .findByItemType(ItemType.PRODUCT)
                .stream()
                .collect(Collectors.groupingBy(
                        pi -> pi.getItemId(),
                        Collectors.mapping(pi -> new PromotionSummaryDTO(pi.getPromotion().getName()), Collectors.toList())
                ));

        Map<Long, List<PromotionSummaryDTO>> comboDirectPromos = promotionItemsRepository
                .findByItemType(ItemType.COMBO)
                .stream()
                .collect(Collectors.groupingBy(
                        pi -> pi.getItemId(),
                        Collectors.mapping(pi -> new PromotionSummaryDTO(pi.getPromotion().getName()), Collectors.toList())
                ));

        var tagPromos = promotionItemsRepository.findByItemType(ItemType.TAG);

        Map<Long, List<PromotionSummaryDTO>> productTagPromos = new HashMap<>();
        Map<Long, List<PromotionSummaryDTO>> comboTagPromos = new HashMap<>();

        for (var promoItem : tagPromos) {
            Long tagId = promoItem.getItemId();
            PromotionSummaryDTO promoSummary = new PromotionSummaryDTO(promoItem.getPromotion().getName());

            // Solo traemos IDs para no tocar LOBs
            productRepository.findByTags_Id(tagId).forEach(p ->
                    productTagPromos.computeIfAbsent(p.id(), k -> new ArrayList<>()).add(promoSummary)
            );

            comboRepository.findByTags_Id(tagId).forEach(c ->
                    comboTagPromos.computeIfAbsent(c.id(), k -> new ArrayList<>()).add(promoSummary)
            );
        }

        var allItems = Stream.concat(
                productRepository.findAll().stream(),
                comboRepository.findAll().stream()
        ).filter(i ->
                (filter.name() == null || i.getName().toLowerCase().contains(filter.name().toLowerCase())) &&
                        (filter.minPrice() == null || i.getPrice() >= filter.minPrice()) &&
                        (filter.maxPrice() == null || i.getPrice() <= filter.maxPrice()) &&
                        (filter.type() == null ||
                                (filter.type() == ItemType.PRODUCT && i instanceof Product) ||
                                (filter.type() == ItemType.COMBO && i instanceof Combo))
        );

        var dtos = allItems.map(item -> {
            ItemDTO dto;
            List<PromotionSummaryDTO> allPromos;

            if (item instanceof Product p) {
                dto = ItemDTO.fromProduct(p);
                allPromos = Stream.concat(
                        productDirectPromos.getOrDefault(p.getId(), List.of()).stream(),
                        productTagPromos.getOrDefault(p.getId(), List.of()).stream()
                ).distinct().toList();
                dto = dto.withPromotions(allPromos);

            } else if (item instanceof Combo c) {
                dto = ItemDTO.fromCombo(c);
                allPromos = Stream.concat(
                        comboDirectPromos.getOrDefault(c.getId(), List.of()).stream(),
                        comboTagPromos.getOrDefault(c.getId(), List.of()).stream()
                ).distinct().toList();
                dto = dto.withPromotions(allPromos);

            } else {
                throw new IllegalStateException("Unknown item type: " + item.getClass());
            }

            return dto;
        });

        if (filter.sort() != null) {
            dtos = dtos.sorted(getComparator(filter.sort()));
        }

        return dtos.toList();
    }

    private Comparator<ItemDTO> getComparator(String sort) {
        return switch (sort) {
            case "price_asc" -> Comparator.comparing(ItemDTO::price);
            case "price_desc" -> Comparator.comparing(ItemDTO::price).reversed();
            case "name_asc" -> Comparator.comparing(ItemDTO::name, String.CASE_INSENSITIVE_ORDER);
            case "name_desc" -> Comparator.comparing(ItemDTO::name, String.CASE_INSENSITIVE_ORDER).reversed();
            default -> Comparator.comparing(ItemDTO::id);
        };
    }
}
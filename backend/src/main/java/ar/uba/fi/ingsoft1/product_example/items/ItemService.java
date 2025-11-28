package ar.uba.fi.ingsoft1.product_example.items;

import ar.uba.fi.ingsoft1.product_example.combo.ComboRepository;
import ar.uba.fi.ingsoft1.product_example.products.ProductRepository;
import ar.uba.fi.ingsoft1.product_example.promotions.PromotionSummaryDTO;
import ar.uba.fi.ingsoft1.product_example.promotions.model.ItemType;
import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionItems;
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
                        PromotionItems::getItemId,
                        Collectors.mapping(pi -> new PromotionSummaryDTO(pi.getPromotion().getName(), pi.getPromotion().isExpired()), Collectors.toList())
                ));

        Map<Long, List<PromotionSummaryDTO>> comboDirectPromos = promotionItemsRepository
                .findByItemType(ItemType.COMBO)
                .stream()
                .collect(Collectors.groupingBy(
                        PromotionItems::getItemId,
                        Collectors.mapping(pi -> new PromotionSummaryDTO(pi.getPromotion().getName(), pi.getPromotion().isExpired()), Collectors.toList())
                ));

        List<PromotionItems> tagPromos = promotionItemsRepository.findByItemType(ItemType.TAG);

        return Stream.concat(productRepository.findAllWithIngredients().stream(), comboRepository.findAllWithProducts().stream())
                .filter(item -> item.matchesFilter(filter))
                .map(item -> {
                    Map<Long, List<PromotionSummaryDTO>> directPromos =
                            item.getItemType() == ItemType.PRODUCT ? productDirectPromos : comboDirectPromos;
                    return item.toDTOWithPromotions(directPromos, tagPromos);
                })
                .sorted(getComparator(filter.sort()))
                .toList();
    }

    private Comparator<ItemDTO> getComparator(String sort) {
        if (sort == null) return Comparator.comparing(ItemDTO::id, Comparator.nullsLast(Long::compareTo));

        return switch (sort) {
            case "price_asc" -> Comparator.comparing(
                    ItemDTO::price,
                    Comparator.nullsLast(Double::compareTo)
            );
            case "price_desc" -> Comparator.comparing(
                    ItemDTO::price,
                    Comparator.nullsLast(Double::compareTo)
            ).reversed();
            case "name_asc" -> Comparator.comparing(
                    ItemDTO::name,
                    Comparator.nullsLast(String.CASE_INSENSITIVE_ORDER)
            );
            case "name_desc" -> Comparator.comparing(
                    ItemDTO::name,
                    Comparator.nullsLast(String.CASE_INSENSITIVE_ORDER)
            ).reversed();
            default -> Comparator.comparing(ItemDTO::id, Comparator.nullsLast(Long::compareTo));
        };
    }
}
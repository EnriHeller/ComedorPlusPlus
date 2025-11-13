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

import java.util.Comparator;
import java.util.List;
import java.util.stream.Stream;

@Service
@RequiredArgsConstructor
public class ItemService {
    private final ProductRepository productRepository;
    private final ComboRepository comboRepository;
    private final PromotionItemsRepository promotionItemsRepository;

    public List<ItemDTO> getItems(ItemSearchDTO filter) {
        var allItems = Stream.concat(
                productRepository.findAll().stream(),
                comboRepository.findAll().stream()
        );

        var filtered = allItems
                .filter(i -> filter.name() == null || i.getName().toLowerCase().contains(filter.name().toLowerCase()))
                .filter(i -> filter.minPrice() == null || i.getPrice() >= filter.minPrice())
                .filter(i -> filter.maxPrice() == null || i.getPrice() <= filter.maxPrice())
                .filter(i -> filter.type() == null || filter.type() == ItemType.PRODUCT && i instanceof Product
                                || filter.type() == ItemType.COMBO && i instanceof Combo);

        var dtos = filtered.map(item -> {
            ItemDTO dto;

            if (item instanceof Product p)
                dto = ItemDTO.fromProduct(p);
            else if (item instanceof Combo c)
                dto = ItemDTO.fromCombo(c);
            else
                throw new IllegalStateException("Unknown type: " + item.getClass());

            var promoItems = promotionItemsRepository.findByItemIdAndItemType(dto.id(), dto.itemType());

            var promos = promoItems.stream()
                    .map(pi -> new PromotionSummaryDTO(
                            pi.getPromotion().getName()
                    ))
                    .toList();

            return new ItemDTO(
                    dto.id(),
                    dto.name(),
                    dto.price(),
                    dto.description(),
                    dto.photoUrl(),
                    dto.photo(),
                    dto.itemType(),
                    dto.type(),
                    promos
            );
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
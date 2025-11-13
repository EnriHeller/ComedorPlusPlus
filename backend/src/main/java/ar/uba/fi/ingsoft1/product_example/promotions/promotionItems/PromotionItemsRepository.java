package ar.uba.fi.ingsoft1.product_example.promotions.promotionItems;

import ar.uba.fi.ingsoft1.product_example.promotions.model.ItemType;
import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionItems;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PromotionItemsRepository extends JpaRepository<PromotionItems, Long> {
    List<PromotionItems> findByItemIdAndItemType(Long itemId, ItemType itemType);
}

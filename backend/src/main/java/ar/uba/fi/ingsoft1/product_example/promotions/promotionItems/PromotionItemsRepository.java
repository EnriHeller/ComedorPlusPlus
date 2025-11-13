package ar.uba.fi.ingsoft1.product_example.promotions.promotionItems;

import ar.uba.fi.ingsoft1.product_example.promotions.model.PromotionItems;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PromotionItemsRepository extends JpaRepository<PromotionItems, Long> {
    void deleteByPromotionId(Long promoId);
}

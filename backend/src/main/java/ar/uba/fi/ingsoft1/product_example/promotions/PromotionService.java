package ar.uba.fi.ingsoft1.product_example.promotions;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.promotions.model.Promotion;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
@RequiredArgsConstructor
public class PromotionService {
    private final PromotionRepository promotionRepository;

    public PromotionDTO create(PromotionCreateDTO data) {
        var promo = data.asPromotion();
        data.items().forEach(i -> promo.getItems().add(i.asPromotionItems(promo)));
        promotionRepository.save(promo);
        return new PromotionDTO(promo);
    }

    public List<PromotionDTO> getPromotions() {
        return promotionRepository.findAll().stream().map(PromotionDTO::new).toList();
    }

    public Optional<PromotionDTO> updatePromotion(Long id, PromotionUpdateDTO update) throws ItemNotFoundException {
        var promo = promotionRepository.findById(id)
                .orElseThrow(() -> new ItemNotFoundException("Promotion not found", id));
        update.applyTo(promo);
        return Optional.of(new PromotionDTO(promotionRepository.save(promo)));
    }

    public void deletePromotion(Long id) throws ItemNotFoundException {
        if (!promotionRepository.existsById(id)) {
            throw new ItemNotFoundException("Promotion not found", id);
        }
        promotionRepository.deleteById(id);
    }

    public List<Promotion> getActivePromotions() {
        return promotionRepository.findAll().stream()
                .filter(promo -> !promo.isExpired())
                .toList();
    }

}

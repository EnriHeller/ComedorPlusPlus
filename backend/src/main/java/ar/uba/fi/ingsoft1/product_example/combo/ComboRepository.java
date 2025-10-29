package ar.uba.fi.ingsoft1.product_example.combo;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ComboRepository extends JpaRepository<Combo, Long>{
//    List<Combo> findByPriceGreaterThan(Double price);
//    List<Combo> findByPriceLessThan(Double price);
//    List<Combo> findByPriceBetween(Double minPrice, Double maxPrice2);
    List<Combo> findByNameContaining(String s);
}
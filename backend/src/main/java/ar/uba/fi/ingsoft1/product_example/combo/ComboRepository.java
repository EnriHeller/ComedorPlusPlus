package ar.uba.fi.ingsoft1.product_example.combo;


import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;


public interface ComboRepository extends JpaRepository<Combo, Long>{
    List<Combo> findByName(String name);
    List<Combo> findByPriceGreaterThan(Integer price);
    List<Combo> findByPriceLessThan(Integer price);
    List<Combo> findByPriceBetween(Integer minPrice, Integer maxPrice2);
    List<Combo> findByNameContaining(String s);
}
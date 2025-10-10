package ar.uba.fi.ingsoft1.product_example.ComboProduct;

import ar.uba.fi.ingsoft1.product_example.combo.Combo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ComboProductRepository extends JpaRepository<ComboProduct, Long> {
    List<ComboProduct> findByCombo_name(String name);

}

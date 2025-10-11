package ar.uba.fi.ingsoft1.product_example.ComboProduct;


import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ComboProductRepository extends JpaRepository<ComboProduct, ComboProductPK> {
    List<ComboProduct> findByCombo_name(String name);
    List<ComboProduct> findByCombo_Id(Long comboId);

}

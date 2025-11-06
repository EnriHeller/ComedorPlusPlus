package ar.uba.fi.ingsoft1.product_example.ComboProduct;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.transaction.annotation.Transactional;

public interface ComboProductRepository extends JpaRepository<ComboProduct, ComboProductPK> {
    List<ComboProduct> findByCombo_name(String name);

    List<ComboProduct> findByCombo_Id(Long comboId);

    @Transactional
    @Modifying
    @Query("DELETE FROM ComboProduct cp WHERE cp.combo.id = :comboId")
    void deleteByComboId(Long comboId);
}

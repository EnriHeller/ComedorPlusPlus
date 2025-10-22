package ar.uba.fi.ingsoft1.product_example.OrderCombo;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderComboRepository extends JpaRepository<OrderCombo, OrderComboPK> {
    List<OrderCombo> findByOrder_Id(Long orderId);
    List<OrderCombo> findByCombo_Id(Long comboId);
    List<OrderCombo> findByOrder_Name(String name);
}

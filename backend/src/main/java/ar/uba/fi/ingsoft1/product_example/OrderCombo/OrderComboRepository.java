package ar.uba.fi.ingsoft1.product_example.OrderCombo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

public interface OrderComboRepository extends JpaRepository<OrderCombo, OrderComboPK> {
    List<OrderCombo> findByOrder_Id(Long orderId);

    List<OrderCombo> findByCombo_Id(Long comboId);

    List<OrderCombo> findByOrder_Name(String name);

    @Modifying
    @Query("DELETE FROM OrderCombo oc WHERE oc.order.id = :orderId")
    void deleteByOrderId(Long orderId);
}

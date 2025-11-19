package ar.uba.fi.ingsoft1.product_example.OrderProduct;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

public interface OrderProductRepository extends JpaRepository<OrderProduct, OrderProductPK> {
    List<OrderProduct> findByOrder_Id(Long orderId);

    List<OrderProduct> findByProduct_Id(Long productId);

    List<OrderProduct> findByOrder_Name(String name);

    @Modifying
    @Query("DELETE FROM OrderProduct op WHERE op.order.id = :orderId")
    void deleteByOrderId(Long orderId);
}

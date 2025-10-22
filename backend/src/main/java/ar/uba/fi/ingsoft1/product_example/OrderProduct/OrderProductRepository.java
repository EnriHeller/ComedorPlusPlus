package ar.uba.fi.ingsoft1.product_example.OrderProduct;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderProductRepository extends JpaRepository<OrderProduct, OrderProductPK> {
    List<OrderProduct> findByOrder_Id(Long orderId);
    List<OrderProduct> findByProduct_Id(Long productId);
    List<OrderProduct> findByOrder_Name(String name);

}

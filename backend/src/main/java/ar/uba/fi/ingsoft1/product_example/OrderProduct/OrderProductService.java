package ar.uba.fi.ingsoft1.product_example.OrderProduct;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.orders.OrderRepository;
import ar.uba.fi.ingsoft1.product_example.products.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
@RequiredArgsConstructor
class OrderProductService {

    private final OrderProductRepository orderProductRepository;
    private final ProductRepository productRepository;
    private final OrderRepository orderRepository;

    public OrderProductDTO createOrderProduct(OrderProductCreateDTO data) {
        var orderProduct = data.asOrderProduct(orderRepository::getReferenceById, productRepository::getReferenceById);
        return new OrderProductDTO(orderProductRepository.save(orderProduct));
    }

    public List<OrderProductDTO> getByOrderId(Long orderId) {
        return orderProductRepository.findByOrder_Id(orderId)
                .stream()
                .map(OrderProductDTO::new)
                .toList();
    }

    public List<OrderProductDTO> getByOrderName(String name) {
        return orderProductRepository.findByOrder_Name(name)
                .stream()
                .map(OrderProductDTO::new)
                .toList();
    }


    public OrderProductDTO getByIds(Long orderId, Long productId) throws ItemNotFoundException {
        var id = new OrderProductPK(orderId, productId);
        var op = orderProductRepository.findById(id)
                .orElseThrow(() -> new ItemNotFoundException("OrderProduct", id));
        return new OrderProductDTO(op);
    }

    public OrderProductDTO update(Long orderId, Long productId, OrderProductUpdateDTO data) throws ItemNotFoundException {
        var id = new OrderProductPK(orderId, productId);
        var op = orderProductRepository.findById(id)
                .orElseThrow(() -> new ItemNotFoundException("OrderProduct", id));

        data.applyTo(op);
        return new OrderProductDTO(orderProductRepository.save(op));
    }

    public void delete(Long orderId, Long productId) throws ItemNotFoundException {
        var id = new OrderProductPK(orderId, productId);
        if (!orderProductRepository.existsById(id)) {
            throw new ItemNotFoundException("OrderProduct", id);
        }
        orderProductRepository.deleteById(id);
    }
}

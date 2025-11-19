package ar.uba.fi.ingsoft1.product_example.OrderProduct;

import ar.uba.fi.ingsoft1.product_example.common.exception.ItemNotFoundException;
import ar.uba.fi.ingsoft1.product_example.orders.Order;
import ar.uba.fi.ingsoft1.product_example.orders.OrderRepository;
import ar.uba.fi.ingsoft1.product_example.products.Product;
import ar.uba.fi.ingsoft1.product_example.products.ProductRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.*;

class OrderProductServiceTest {

    private OrderProductRepository orderProductRepository;
    private ProductRepository productRepository;
    private OrderRepository orderRepository; 

    private OrderProductService service;

    @BeforeEach
    void setup() {
        orderProductRepository = mock(OrderProductRepository.class);
        productRepository = mock(ProductRepository.class);
        orderRepository = mock(OrderRepository.class);

        service = new OrderProductService(orderProductRepository, productRepository, orderRepository);
    }

    @Test
    void createOrderProduct_savesAndReturnsDTO() {
        Order order = new Order();
        order.setId(10L);

        Product product = new Product();
        product.setId(20L);

        OrderProduct op = new OrderProduct();
        OrderProductPK pk = new OrderProductPK(10L, 20L);
        op.setId(pk);
        op.setOrder(order);
        op.setProduct(product);

        OrderProductCreateDTO dto = new OrderProductCreateDTO(
                5,
                10L,
                20L
        );

        when(orderRepository.getReferenceById(10L)).thenReturn(order);
        when(productRepository.getReferenceById(20L)).thenReturn(product);

        when(orderProductRepository.save(any())).thenReturn(op);

        var result = service.createOrderProduct(dto);

        assertNotNull(result);
        verify(orderProductRepository).save(any(OrderProduct.class));
    }

    @Test
    void createBulk_savesAllEntries() {
        Order order = new Order();
        order.setId(999L);

        Product product = new Product();
        product.setId(200L);

        OrderProduct op = new OrderProduct();
        OrderProductPK pk = new OrderProductPK(999L, 200L);
        op.setId(pk);
        op.setOrder(order);
        op.setProduct(product);

        when(orderRepository.getReferenceById(anyLong())).thenReturn(order);
        when(productRepository.getReferenceById(anyLong())).thenReturn(product);
        when(orderProductRepository.save(any())).thenReturn(op);

        List<OrderProductBulkItemDTO> items = List.of(
                new OrderProductBulkItemDTO(2, 100L),
                new OrderProductBulkItemDTO(4, 200L)
        );

        var result = service.createBulk(999L, items);

        assertThat(result).hasSize(2);
        verify(orderProductRepository, times(2)).save(any(OrderProduct.class));
    }

    @Test
    void getByOrderId_returnsList() {
        Order order = new Order();
        order.setId(5L);

        Product product = new Product();
        product.setId(10L);

        OrderProduct op = new OrderProduct();
        OrderProductPK pk = new OrderProductPK(5L, 10L);
        op.setId(pk);
        op.setOrder(order);
        op.setProduct(product);
        op.setQuantity(3);

        when(orderProductRepository.findByOrder_Id(5L))
                .thenReturn(List.of(op));

        var result = service.getByOrderId(5L);

        assertThat(result).hasSize(1);
        verify(orderProductRepository).findByOrder_Id(5L);
    }

    @Test
    void getByOrderName_returnsList() {
        Order order = new Order();
        order.setId(5L);

        Product product = new Product();
        product.setId(10L);

        OrderProduct op = new OrderProduct();
        OrderProductPK pk = new OrderProductPK(5L, 10L);
        op.setId(pk);
        op.setOrder(order);
        op.setProduct(product);

        when(orderProductRepository.findByOrder_Name("test"))
                .thenReturn(List.of(op));

        var result = service.getByOrderName("test");

        assertThat(result).hasSize(1);
        verify(orderProductRepository).findByOrder_Name("test");
    }

    @Test
    void getByIds_foundReturnsList() {
        Order order = new Order();
        order.setId(1L);

        Product product = new Product();
        product.setId(2L);

        OrderProduct op = new OrderProduct();
        OrderProductPK pk = new OrderProductPK(1L, 2L);
        op.setId(pk);
        op.setOrder(order);
        op.setProduct(product);

        when(orderProductRepository.findById(any()))
                .thenReturn(Optional.of(op));

        var result = service.getByIds(1L, 2L);

        assertThat(result).hasSize(1);
    }

    @Test
    void getByIds_notFoundReturnsEmptyList() {
        when(orderProductRepository.findById(any()))
                .thenReturn(Optional.empty());

        var result = service.getByIds(1L, 2L);

        assertThat(result).isEmpty();
    }

    @Test
    void update_updatesAndSaves() throws Exception {
        Order order = new Order();
        order.setId(1L);

        Product product = new Product();
        product.setId(2L);

        OrderProduct op = new OrderProduct();
        OrderProductPK pk = new OrderProductPK(1L, 2L);
        op.setId(pk);
        op.setOrder(order);
        op.setProduct(product);

        OrderProductUpdateDTO update = mock(OrderProductUpdateDTO.class);

        when(orderProductRepository.findById(any())).thenReturn(Optional.of(op));
        when(orderProductRepository.save(any())).thenReturn(op);

        var result = service.update(1L, 2L, update);

        assertNotNull(result);
        verify(update).applyTo(op);
        verify(orderProductRepository).save(op);
    }

    @Test
    void update_notFoundThrows() {
        when(orderProductRepository.findById(any()))
                .thenReturn(Optional.empty());

        assertThrows(ItemNotFoundException.class,
                () -> service.update(1L, 2L, mock(OrderProductUpdateDTO.class)));
    }

    @Test
    void delete_deletesWhenExists() throws Exception {
        when(orderProductRepository.existsById(any()))
                .thenReturn(true);

        service.delete(1L, 2L);

        verify(orderProductRepository).deleteById(any());
    }

    @Test
    void delete_throwsWhenNotExists() {
        when(orderProductRepository.existsById(any()))
                .thenReturn(false);

        assertThrows(ItemNotFoundException.class,
                () -> service.delete(1L, 2L));

        verify(orderProductRepository, never()).deleteById(any());
    }
}

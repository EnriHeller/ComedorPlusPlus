package ar.uba.fi.ingsoft1.product_example.orders;

public record OrderDTO(long id, String name, Double price, OrderStatus status, Long userId) {
    public OrderDTO(Order order) {
        this(order.getId(), order.getName(), order.getPrice(), order.getStatus(), order.getUserId());
    }
}

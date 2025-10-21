package ar.uba.fi.ingsoft1.product_example.orders;

public record OrderDTO(
        long id,
        String name,
        Integer price,
        OrderStatus status
) {
    public OrderDTO(Order order) {
        this(
                order.getId(),
                order.getName(),
                order.getPrice(),
                order.getStatus()
        );
    }
}

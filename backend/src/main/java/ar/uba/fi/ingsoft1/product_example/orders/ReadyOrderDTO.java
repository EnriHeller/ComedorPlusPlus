package ar.uba.fi.ingsoft1.product_example.orders;

public record ReadyOrderDTO(
        Long id,
        String name,
        Double price
) {
    public ReadyOrderDTO(Order order) {
        this(order.getId(), order.getName(), order.getPrice());
    }
}

package ar.uba.fi.ingsoft1.product_example.OrderProduct;

record OrderProductDTO(long orderId, long itemId, String name, Integer quantity) {
    public OrderProductDTO(OrderProduct orderProduct) {
        this(orderProduct.getOrder().getId(), orderProduct.getProduct().getId(), orderProduct.getProduct().getName(),
                orderProduct.getQuantity());
    }
}

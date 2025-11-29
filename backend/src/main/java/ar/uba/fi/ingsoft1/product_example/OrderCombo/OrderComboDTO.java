package ar.uba.fi.ingsoft1.product_example.OrderCombo;

record OrderComboDTO(long orderId, long itemId, String name, Integer quantity) {
    public OrderComboDTO(OrderCombo orderCombo) {
        this(orderCombo.getOrder().getId(), orderCombo.getCombo().getId(), orderCombo.getCombo().getName(),
                orderCombo.getQuantity());
    }
}

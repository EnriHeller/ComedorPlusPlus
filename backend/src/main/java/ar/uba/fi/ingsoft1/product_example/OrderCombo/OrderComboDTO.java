package ar.uba.fi.ingsoft1.product_example.OrderCombo;

record OrderComboDTO(
        long orderId,
        long comboId,
        Integer quantity
) {
    public OrderComboDTO(OrderCombo orderCombo) {
        this(
                orderCombo.getOrder().getId(),
                orderCombo.getCombo().getId(),
                orderCombo.getQuantity()
        );
    }
}

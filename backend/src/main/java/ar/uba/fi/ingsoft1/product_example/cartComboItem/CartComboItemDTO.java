package ar.uba.fi.ingsoft1.product_example.cartComboItem;

import ar.uba.fi.ingsoft1.product_example.combo.Combo;

public record CartComboItemDTO(
        Long id,
        Long comboId,
        String name,
        Double price,
        Integer quantity,
        Double subtotal
) {
    public CartComboItemDTO(CartComboItem entity) {
        this(
                entity.getId(),
                entity.getCombo().getId(),
                getComboName(entity.getCombo()),
                getComboPrice(entity.getCombo()),
                entity.getQuantity(),
                entity.getSubtotal()
        );
    }

    private static String getComboName(Combo combo) {
        return combo.getName();
    }

    private static Double getComboPrice(Combo combo) {
        return combo.getPrice();
    }
}

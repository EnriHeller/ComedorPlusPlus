package ar.uba.fi.ingsoft1.product_example.cartComboItem;

import jakarta.validation.constraints.NotNull;

public record CartComboItemDeleteDTO(@NotNull Long comboId,
                                     @NotNull Long cartId) {
}
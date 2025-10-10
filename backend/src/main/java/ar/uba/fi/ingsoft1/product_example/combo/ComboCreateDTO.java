package ar.uba.fi.ingsoft1.product_example.combo;

import lombok.NonNull;
import org.springframework.validation.annotation.Validated;



record ComboCreateDTO(
        @Validated @NonNull String name,
        @Validated @NonNull String description,
        @Validated @NonNull Integer price
) {
    public Combo asCombo() {
        return new Combo(name, description, price);
    }
}
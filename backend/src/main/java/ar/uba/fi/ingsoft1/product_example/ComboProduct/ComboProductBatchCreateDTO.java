package ar.uba.fi.ingsoft1.product_example.ComboProduct;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import lombok.NonNull;
import org.springframework.validation.annotation.Validated;

import java.util.List;

@Validated
public record ComboProductBatchCreateDTO(
        @NonNull Long comboId,
        @NotEmpty @Valid List<SingleComboProductDTO> products
) {
    public record SingleComboProductDTO(
            @NonNull Long productId,
            @NonNull Integer quantity
    ) {}
}

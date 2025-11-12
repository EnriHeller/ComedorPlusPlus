package ar.uba.fi.ingsoft1.product_example.tag;

import org.springframework.validation.annotation.Validated;
import lombok.NonNull;

@Validated
public record TagCreateDTO(
        @NonNull String name
) {
    public Tag asTag() {
        return new Tag(name);
    }
}

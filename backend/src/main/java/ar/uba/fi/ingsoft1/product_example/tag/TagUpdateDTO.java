package ar.uba.fi.ingsoft1.product_example.tag;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.Optional;

public record TagUpdateDTO(
        Optional<@NotBlank String> name
) {
    public Tag applyTo(Tag tag) {
        name.ifPresent(tag::setName);
        return tag;
    }
}

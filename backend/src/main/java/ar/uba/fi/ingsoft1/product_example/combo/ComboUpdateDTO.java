package ar.uba.fi.ingsoft1.product_example.combo;

import jakarta.validation.constraints.PositiveOrZero;

import java.util.Optional;

record ComboUpdateDTO(
        Optional<String> name,
        Optional<String> description,
        Optional<@PositiveOrZero Double> price,
        Optional<String> photo,
        Optional<String> photoUrl

) {
    public Combo applyTo(Combo combo) {
        name.ifPresent(combo::setName);
        description.ifPresent(combo::setDescription);
        price.ifPresent(combo::setPrice);
        photoUrl.ifPresent(combo::setPhotoUrl);
        photo.ifPresent(combo::setPhoto);
        return combo;
    }
}

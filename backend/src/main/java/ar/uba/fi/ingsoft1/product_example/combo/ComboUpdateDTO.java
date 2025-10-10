package ar.uba.fi.ingsoft1.product_example.combo;



import java.util.Optional;

record ComboUpdateDTO(
        Optional<String> name,
        Optional<String> description,
        Optional<Integer> price
) {
    public Combo applyTo(Combo combo) {
        name.ifPresent(combo::setName);
        description.ifPresent(combo::setDescription);
        price.ifPresent(combo::setPrice);
        return combo;
    }
}

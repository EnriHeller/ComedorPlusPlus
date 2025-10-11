package ar.uba.fi.ingsoft1.product_example.ComboProduct;


import java.util.Optional;

record ComboProductUpdateDTO(
        Optional<Integer> quantity
) {
    public ComboProduct applyTo(ComboProduct comboProduct) {
        quantity.ifPresent(comboProduct::setQuantity);
        return comboProduct;
    }
}

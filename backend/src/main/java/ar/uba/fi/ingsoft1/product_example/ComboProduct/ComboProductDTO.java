package ar.uba.fi.ingsoft1.product_example.ComboProduct;

record ComboProductDTO(
        long id,
        long comboId,
        long productId,
        Integer quantity

) {
    public ComboProductDTO(ComboProduct comboProduct) {
        this(comboProduct.getId(), comboProduct.getCombo().getId(), comboProduct.getProduct().getId(), comboProduct.getQuantity());

    }
}

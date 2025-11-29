package ar.uba.fi.ingsoft1.product_example.ComboProduct;

record ComboProductDTO(long comboId, long productId, String productName, Integer quantity

) {
    public ComboProductDTO(ComboProduct comboProduct) {
        this(comboProduct.getCombo().getId(), comboProduct.getProduct().getId(), comboProduct.getProduct().getName(),
                comboProduct.getQuantity());
    }
}

package ar.uba.fi.ingsoft1.product_example.promotions.model;

public class FreeItem {
    private Long id;

    public FreeItem(String params) {
        this.id = Long.parseLong(params);
    }
}

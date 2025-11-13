package ar.uba.fi.ingsoft1.product_example.promotions.model;

public class Discount {
    private Integer value;

    public Discount(String params) {
        String numeric = params.replace("%", "").trim();
        this.value = Integer.parseInt(numeric);
    }
}

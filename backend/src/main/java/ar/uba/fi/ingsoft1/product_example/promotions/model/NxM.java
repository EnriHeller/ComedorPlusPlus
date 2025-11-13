package ar.uba.fi.ingsoft1.product_example.promotions.model;

public class NxM {
    private Integer n;
    private Integer m;

    public NxM(String params) {
        var values = params.split(",");
        this.n = Integer.parseInt(values[0]);
        this.m = Integer.parseInt(values[1]);
    }

}

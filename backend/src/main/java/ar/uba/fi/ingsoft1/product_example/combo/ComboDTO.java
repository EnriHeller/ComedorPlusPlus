package ar.uba.fi.ingsoft1.product_example.combo;

record ComboDTO(
        long id,
        String name,
        String description,
        Double price,
        String photo,
        String photoUrl

)  {
    public ComboDTO(Combo combo) {
        this(combo.getId(), combo.getName(), combo.getDescription(), combo.getPrice(), combo.getPhoto(), combo.getPhotoUrl());
    }
}

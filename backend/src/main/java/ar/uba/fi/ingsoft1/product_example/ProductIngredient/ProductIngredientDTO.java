package ar.uba.fi.ingsoft1.product_example.ProductIngredient;


public record ProductIngredientDTO(
        long productId,
        long ingredientId,
        String ingredientName,
        double quantity
) {
    public ProductIngredientDTO(ProductIngredient productIngredient) {
        this(
                productIngredient.getProduct().getId(),
                productIngredient.getIngredient().getId(),
                productIngredient.getIngredient().getName(),
                productIngredient.getQuantity()
        );
    }
}

package ar.uba.fi.ingsoft1.product_example.ingredients;

public record IngredientDTO(
        long id,
        String name,
        Integer quantity
) {
    public IngredientDTO(Ingredient ingredient) {
        this(
                ingredient.getId(),
                ingredient.getName(),
                ingredient.getQuantity()
        );
    }
}

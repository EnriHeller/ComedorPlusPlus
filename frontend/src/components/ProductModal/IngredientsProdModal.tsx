import { GenericListModal } from "@/components/ProductModal/GenericList.tsx";
import { ingredientsService } from "@/services/IngredientService";
import type { ProductIngredientResponse } from "@/utils/interfaces/services/product";

export const IngredientsProdModal = (props: any) => (
  <GenericListModal<ProductIngredientResponse>
    {...props}
    title="Ver Ingredientes"
    emptyMessage="No hay ingredientes para mostrar"
    fetchFn={(token: string, id: string) => ingredientsService.getIngredientsOf(token, id)}
    mapFn={(json) => json as ProductIngredientResponse[]}
    itemKey="ingredientId"
    itemName="ingredientName"
    itemQuantity="quantity"
  />
);

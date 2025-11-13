import { GenericSelector } from "@/components/Selectors/GenericSelector.tsx";
import { ingredientsService } from "@/services/IngredientService.ts";
import { IngredientsSelectorProps } from "@/utils/interfaces/components/components.ts";
import { IngredientsResponse } from "@/utils/interfaces/services.ts";

export const IngredientsSelector = ({ selectedIngredients, setSelectedIngredients }: IngredientsSelectorProps) => (
  <GenericSelector<IngredientsResponse>
    title="Ingredientes"
    placeholder="Seleccionar ingrediente"
    service={(token) => ingredientsService.getIngredients(token)}
    selectedItems={selectedIngredients}
    setSelectedItems={setSelectedIngredients}
  />
);

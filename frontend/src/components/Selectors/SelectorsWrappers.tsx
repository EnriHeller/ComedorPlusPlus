import { GenericSelector } from "@/components/Selectors/GenericSelector.tsx";
import { ingredientsService } from "@/services/IngredientService.ts";
import {
    IngredientsSelectorProps,
    ProductsSelectorProps,
} from "@/utils/interfaces/components/components.ts";
import {IngredientsResponse, ProductsResponse} from "@/utils/interfaces/services.ts";
import {productsService} from "@/services/ProductService.ts";

export const IngredientsSelector = ({ selectedIngredients, setSelectedIngredients }: IngredientsSelectorProps) => (
  <GenericSelector<IngredientsResponse>
    title="Ingredientes"
    placeholder="Seleccionar ingrediente"
    service={(token) => ingredientsService.getIngredients(token)}
    selectedItems={selectedIngredients}
    setSelectedItems={setSelectedIngredients}
  />
);

export const ProductsSelector = ({ selectedProducts, setSelectedProducts }: ProductsSelectorProps) => (
    <GenericSelector<ProductsResponse>
        title="Productos"
        placeholder="Seleccionar producto"
        service={(token) => productsService.getProducts(token)}
        selectedItems={selectedProducts}
        setSelectedItems={setSelectedProducts}
    />
);

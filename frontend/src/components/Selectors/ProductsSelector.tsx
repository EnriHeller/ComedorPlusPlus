import { GenericSelector } from "@/components/Selectors/GenericSelector.tsx";
import { productsService } from "@/services/ProductService.ts";
import { ProductsSelectorProps } from "@/utils/interfaces/components/components.ts";
import { ProductsResponse } from "@/utils/interfaces/services.ts";

export const ProductsSelector = ({ selectedProducts, setSelectedProducts }: ProductsSelectorProps) => (
  <GenericSelector<ProductsResponse>
    title="Productos"
    placeholder="Seleccionar producto"
    service={(token) => productsService.getProducts(token)}
    selectedItems={selectedProducts}
    setSelectedItems={setSelectedProducts}
  />
);

import { GenericListModal } from "@/components/ProductModal/GenericList.tsx";
import { combosService } from "@/services/CombosService";
import type { ComboProductsResponse } from "@/utils/interfaces/services/combo";

export const ComboProdModal = (props: any) => (
  <GenericListModal<ComboProductsResponse>
    {...props}
    title="Ver Productos"
    emptyMessage="No hay productos para mostrar"
    fetchFn={(token: string, id: string) => combosService.getProductsOf(token, id)}
    mapFn={(json) => json as ComboProductsResponse[]}
    itemKey="productId"
    itemName="productName"
    itemQuantity="quantity"
  />
);

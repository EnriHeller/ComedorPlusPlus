import { useState } from "react";

import { GenericTableModal } from "@/components/GenericModalListing";
import { GestorButton } from "@/components/ProductsGestorModule/GestorButton";
import { ordersService } from "@/services/OrderService";
import type { OrderItem } from "@/utils/interfaces/services/order";

interface OrderItemsButtonProps {
  orderId: string;
  getToken: () => Promise<string>;
  handleResponse: (response: Response, parser: (json: any) => any) => Promise<any>;
  buttonText?: string;
}

export const OrderItemsButton = ({
  orderId,
  getToken,
  handleResponse,
  buttonText = "Ver ítems",
}: OrderItemsButtonProps) => {
  const [openModal, setOpenModal] = useState(false);

  const handleClick = () => {
    setOpenModal(true);
  };

  return (
    <>
      <GestorButton onClick={handleClick} text={buttonText} />

      <GenericTableModal
        open={openModal}
        setOpenModal={setOpenModal}
        title="Productos del Pedido"
        fetchFn={async (token: string, orderId: string | number | undefined) => {
          const prods = await ordersService.getProducts(token, String(orderId));
          const cbs = await ordersService.getCombos(token, String(orderId));
          const parsedProds = await handleResponse(prods, (json) => json as OrderItem[]);
          const parsedCbs = await handleResponse(cbs, (json) => json as OrderItem[]);
          return parsedProds.concat(parsedCbs);
        }}
        getToken={getToken}
        columnTitles={["Nombre", "Cantidad"]}
        columnKeys={["name", "quantity"]}
        id={orderId}
      />
    </>
  );
};

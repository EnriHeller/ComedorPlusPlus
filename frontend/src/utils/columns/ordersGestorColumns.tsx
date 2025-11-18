import { ColumnDef } from "@tanstack/react-table";

import { ActionsCell } from "@/components/ActionsCell/ActionsCell.tsx";
import { SelectableCell } from "@/components/OptionsCell/OptionsCell.tsx";
import { OrderItemsButton } from "@/components/OrderItemsButton";
import { getStatusStyles } from "@/styles/styles.ts";
import { ORDER_STATUS } from "@/utils/constants/mappings.ts";
import { shortName } from "@/utils/helpers/shortName.ts";
import { OrdersResponse } from "@/utils/interfaces/services.ts";

export const getOrdersColumns = (
  handleStatusChange: (id: string, status: string) => void,
  handleDelete: () => void,
  setSelectedOrder: (p: any) => void,
  setOpenModal: (v: boolean) => void,
  openModal: boolean,
  getToken: () => Promise<string>,
  handleResponse: (response: Response, parser: (json: any) => any) => Promise<any>,
): ColumnDef<OrdersResponse>[] => [
  { accessorKey: "name", header: "User ID", cell: ({ row }) => <>{shortName(row.original.name, 11)}</> },
  { accessorKey: "price", header: "Precio" },
  {
    accessorKey: "status",
    header: "Estado",
    cell: ({ row }) => {
      const currentStatusKey = row.original.status;
      const currentLabel =
        Object.values(ORDER_STATUS).find((s) => s.key === currentStatusKey)?.label ?? currentStatusKey;

      return (
        <SelectableCell
          row={row}
          options={Object.values(ORDER_STATUS)}
          getStyles={getStatusStyles}
          onSelect={handleStatusChange}
          currentLabel={currentLabel}
          valueKey="status"
        />
      );
    },
  },
  {
    accessorKey: "products",
    header: "Productos",
    cell: ({ row }) => (
      <OrderItemsButton orderId={row.original.id} getToken={getToken} handleResponse={handleResponse} />
    ),
  },
  {
    accessorKey: "actions",
    header: "Acciones",
    cell: ({ row }) => (
      <ActionsCell
        row={row}
        handleDelete={handleDelete}
        setSelectedProduct={setSelectedOrder}
        setOpenEModal={setOpenModal}
        openEModal={openModal}
      />
    ),
  },
];

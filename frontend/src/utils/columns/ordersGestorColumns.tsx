import { ColumnDef } from "@tanstack/react-table";

import { ActionsCell } from "@/components/ActionsCell/ActionsCell.tsx";
import { SelectableCell } from "@/components/OptionsCell/OptionsCell.tsx";
import { getStatusStyles } from "@/styles/styles.ts";
import { ORDER_STATUS } from "@/utils/constants/mappings.ts";
import { shortName } from "@/utils/helpers/shortName.ts";
import { OrdersResponse } from "@/utils/interfaces/services.ts";
import {GestorButton} from "@/components/ProductsGestorModule/GestorButton.tsx";

export const getOrdersColumns = (
  handleStatusChange: (id: string, status: string) => void,
  handleDelete: () => void,
  setSelectedOrder: (p: any) => void,
  setOpenModal: (v: boolean) => void,
  openModal: boolean,
  handleOnClick: (row: any) => void,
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
    cell: ({ row }) => <GestorButton onClick={() => handleOnClick({ row })} text={"Ver ítems"} />,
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

import { ColumnDef } from "@tanstack/react-table";
import { Stack } from "@mui/material";

import { ActionsCell } from "@/components/ActionsCell/ActionsCell";
import { OrderItemsButton } from "@/components/OrderItemsButton";
import { shortName } from "@/utils/helpers/shortName";
import { OrdersResponse } from "@/utils/interfaces/services";
import { GestorChip } from "@/components/GestorChip/GestorChip";
import { getStatusChipStyle } from "@/utils/helpers/orderStatusStyle";
import { GestorButton } from "@/components/ProductsGestorModule/GestorButton";

const statusLabels: Record<string, string> = {
  PENDING: "Pendiente de pago",
  PROCESSING: "En preparación",
  READY: "Listo para retirar",
  COMPLETED: "Completado",
  CANCELED: "Cancelado",
};

const StatusActions = ({
  id,
  status,
  handleStatusChange,
}: {
  id: string;
  status: string;
  handleStatusChange: (id: string, status: string) => void;
}) => {
  switch (status) {
    case "PENDING":
      return (
        <Stack direction="row" spacing={1}>
          <GestorButton
            text="Pagar"
            onClick={() => handleStatusChange(id, "PROCESSING")}
          />
          <GestorButton
            text="Cancelar"
            color="error"
            onClick={() => handleStatusChange(id, "CANCELED")}
          />
        </Stack>
      );

    case "PROCESSING":
      return (
        <GestorButton
          text="Marcar listo"
          onClick={() => handleStatusChange(id, "READY")}
        />
      );

    case "READY":
      return (
        <GestorButton
          text="Completar"
          color="success"
          onClick={() => handleStatusChange(id, "COMPLETED")}
        />
      );

    default:
      return null; // COMPLETED / CANCELED
  }
};

export const getOrdersColumns = (
  handleStatusChange: (id: string, status: string) => void,
  handleDelete: (orderId: number) => void,
  getToken: () => Promise<string>,
  handleResponse: (response: Response, parser: (json: any) => any) => Promise<any>,
): ColumnDef<OrdersResponse>[] => [
  {
    accessorKey: "name",
    header: "User ID",
    cell: ({ row }) => <>{shortName(row.original.name, 11)}</>,
  },

  { accessorKey: "price", header: "Precio" },

  /** ESTADO (solo chip) */
  {
    accessorKey: "status",
    header: "Estado",
    cell: ({ row }) => {
      const status = row.original.status;
      const chipStyle = getStatusChipStyle(status);

      return <GestorChip {...chipStyle} text={statusLabels[status]} />;
    },
  },

  /** CAMBIAR ESTADO */
  {
    accessorKey: "changeState",
    header: "Cambiar estado",
    cell: ({ row }) => (
      <StatusActions
        id={row.original.id}
        status={row.original.status}
        handleStatusChange={handleStatusChange}
      />
    ),
  },

  /** PRODUCTOS */
  {
    accessorKey: "products",
    header: "Productos",
    cell: ({ row }) => (
      <OrderItemsButton
        orderId={row.original.id}
        getToken={getToken}
        handleResponse={handleResponse}
      />
    ),
  },

  /** ELIMINAR */
  {
    accessorKey: "actions",
    header: "Acciones",
    cell: ({ row }) => (
      <ActionsCell row={row} handleDelete={handleDelete} />
    ),
  },
];

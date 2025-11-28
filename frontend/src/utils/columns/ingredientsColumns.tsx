import { ColumnDef } from "@tanstack/react-table";

import { ActionsCell } from "@/components/ActionsCell/ActionsCell.tsx";
import { shortName } from "@/utils/helpers/shortName.ts";
import type { IngredientsResponse } from "@/utils/interfaces/services";

export const getIngredientsColumns = (
  handleDelete: (ingredientId: number) => void,
  setSelectedIngredient: (p: any) => void,
  setOpenEModal: (v: boolean) => void,
  openEModal: boolean,
): ColumnDef<IngredientsResponse>[] => [
  { accessorKey: "name", header: "Nombre", cell: ({ row }) => <>{shortName(row.original.name, 11)}</> },
  { accessorKey: "quantity", header: "Stock" },
  {
    accessorKey: "actions",
    header: "Acciones",
    cell: ({ row }) => (
      <ActionsCell
        row={row}
        handleDelete={handleDelete}
        setSelectedProduct={setSelectedIngredient}
        setOpenEModal={setOpenEModal}
        openEModal={openEModal}
      />
    ),
  },
];

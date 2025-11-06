import { ColumnDef } from "@tanstack/react-table";
import {shortName} from "@/utils/helpers/shortName.ts";
import {ActionsCell} from "@/components/ActionsCell/ActionsCell.tsx";
import {IngredientsResponse} from "@/utils/interfaces/services.ts";

export const getIngredientsColumns = (
    handleDelete: () => void,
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
import { ColumnDef } from "@tanstack/react-table";
import {PromotionRes} from "@/utils/interfaces/services.ts";
import {shortName} from "@/utils/helpers/shortName.ts";
import {ActionsCell} from "@/components/ActionsCell/ActionsCell.tsx";

export const getPromotionsColumns = (
    handleDelete: () => void,
    setSelectedProduct: (p: any) => void,
): ColumnDef<PromotionRes>[] => [
    { accessorKey: "id", header: "ID" },
    {
        accessorKey: "name",
        header: "Nombre",
        cell: ({ row }) => <> {row.original.name ? shortName(row.original.name, 11) : "-"}</>,
    },
    { accessorKey: "description", header: "Descripción" },
    { accessorKey: "type", header: "Tipo" },
    {
        accessorKey: "description",
        header: "Descripción",
        cell: ({ row }) => <>{row.original.description ? shortName(row.original.description, 11) : "-"}</>,
    },
    {
        accessorKey: "photoUrl",
        header: "Imagen",
        cell: ({ row }) => <>{row.original.photoUrl ? shortName(row.original.photoUrl, 11) : "-"}</>,
    },
    { accessorKey: "isExpired", header: "Está vencida?" },
    {
        accessorKey: "actions",
        header: "Acciones",
        cell: ({ row }) => (
            <ActionsCell
                row={row}
                handleDelete={handleDelete}
                setSelectedProduct={setSelectedProduct}
            />
        ),
    },
];
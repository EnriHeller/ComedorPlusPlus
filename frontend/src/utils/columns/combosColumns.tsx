import { ColumnDef } from "@tanstack/react-table";
import {ProductsResponse} from "@/utils/interfaces/services.ts";
import {shortName} from "@/utils/helpers/shortName.ts";
import {GestorButton} from "@/components/ProductsGestorModule/GestorButton.tsx";
import {ActionsCell} from "@/components/ActionsCell/ActionsCell.tsx";

export const getCombosColumns = (
    handleOnClick: (params: any) => void,
    handleDelete: () => void,
    setSelectedCombo: (p: any) => void,
    setOpenEModal: (v: boolean) => void,
    openEModal: boolean,
    setOpenAModal: (v: boolean) => void,
    openAModal: boolean
): ColumnDef<ProductsResponse>[] => [
    { accessorKey: "id", header: "ID" },
    {
        accessorKey: "name",
        header: "Nombre",
        cell: ({ row }) => <> {row.original.name ? shortName(row.original.name, 11) : "-"}</>,
    },
    { accessorKey: "price", header: "Precio" },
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
    {
        accessorKey: "products",
        header: "Productos",
        cell: ({ row }) => <GestorButton onClick={() => handleOnClick({ row })} text={"Ver productos"} />,
    },
    {
        accessorKey: "actions",
        header: "Acciones",
        cell: ({ row }) => (
            <ActionsCell
                row={row}
                handleDelete={handleDelete}
                setSelectedProduct={setSelectedCombo}
                setOpenEModal={setOpenEModal}
                openEModal={openEModal}
                setOpenAModal={setOpenAModal}
                openAModal={openAModal}
                aggProducts={true}
            />
        ),
    },
];
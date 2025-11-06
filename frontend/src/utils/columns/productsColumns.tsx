import { ColumnDef } from "@tanstack/react-table";
import {ProductsResponse} from "@/utils/interfaces/services.ts";
import {shortName} from "@/utils/helpers/shortName.ts";
import {PRODUCT_TYPE, ProductType} from "@/utils/constants/mappings.ts";
import {GestorButton} from "@/components/ProductsGestorModule/GestorButton.tsx";
import {ActionsCell} from "@/components/ActionsCell/ActionsCell.tsx";

export const getProductsColumns = (
    handleOnClick: (params: any) => void,
    handleDelete: () => void,
    setSelectedProduct: (p: any) => void,
    setOpenEModal: (v: boolean) => void,
    openEModal: boolean,
): ColumnDef<ProductsResponse>[] => [
    { accessorKey: "id", header: "ID" },
    {
        accessorKey: "name",
        header: "Nombre",
        cell: ({ row }) => <> {row.original.name ? shortName(row.original.name, 11) : "-"}</>,
    },
    { accessorKey: "price", header: "Precio" },
    { accessorKey: "stock", header: "Stock" },
    {
        accessorKey: "description",
        header: "Descripción",
        cell: ({ row }) => <>{row.original.description ? shortName(row.original.description, 11) : "-"}</>,
    },
    {
        accessorKey: "type",
        header: "Tipo",
        cell: ({ row }) => PRODUCT_TYPE[row.original.type as ProductType],
    },
    {
        accessorKey: "photoUrl",
        header: "Imagen",
        cell: ({ row }) => <>{row.original.photoUrl ? shortName(row.original.photoUrl, 11) : "-"}</>,
    },
    {
        accessorKey: "ingredients",
        header: "Ingredientes",
        cell: ({ row }) =>
            row.original.type === "PREPARED" && (
                <GestorButton onClick={() => handleOnClick({ row })} text="Ver ingredientes" />
            ),
    },
    {
        accessorKey: "actions",
        header: "Acciones",
        cell: ({ row }) => (
            <ActionsCell
                row={row}
                handleDelete={handleDelete}
                setSelectedProduct={setSelectedProduct}
                setOpenEModal={setOpenEModal}
                openEModal={openEModal}
            />
        ),
    },
];
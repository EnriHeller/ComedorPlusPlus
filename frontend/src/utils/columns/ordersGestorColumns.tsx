import {ColumnDef} from "@tanstack/react-table";
import {OrdersResponse} from "@/utils/interfaces/services.ts";
import {shortName} from "@/utils/helpers/shortName.ts";
import {OptionsCell} from "@/components/OptionsCell/OptionsCell.tsx";
import {ActionsCell} from "@/components/ActionsCell/ActionsCell.tsx";

export const getOrdersColumns = (
    handleStatusChange: (id: string, status: string) => void,
    handleDelete: () => void,
    setSelectedOrder: (p: any) => void,
    setOpenModal: (v: boolean) => void,
    openModal: boolean,
): ColumnDef<OrdersResponse>[] => [
    { accessorKey: "name", header: "Nombre", cell: ({ row }) => <>{shortName(row.original.name, 11)}</> },
    { accessorKey: "price", header: "Precio" },
    {
        accessorKey: "status",
        header: "Estado",
        cell: ({ row }) => <OptionsCell row={row} onChangeStatus={handleStatusChange} />,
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

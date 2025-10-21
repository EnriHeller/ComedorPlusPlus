import { ColumnDef } from "@tanstack/react-table";

export interface ProductTableProps<T> {
    data: T[];
    columns: ColumnDef<T, any>[];
    name?: string,
}

export interface GestorModuleProps extends ProductTableProps<any> {
    setOpenModal: (open: boolean) => void;
}
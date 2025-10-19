import { Box, Typography } from "@mui/material";
import { FC, useState } from "react";
import {
    SortingState,
    flexRender,
    getCoreRowModel,
    getSortedRowModel,
    useReactTable
} from "@tanstack/react-table";
import { ProductTableProps } from "@/utils/interfaces/components/tables";

const DataTable: FC<ProductTableProps<any>> = ({ data, columns }) => {
    const [sorting, setSorting] = useState<SortingState>([]);

    const table = useReactTable({
        data,
        columns,
        state: { sorting },
        onSortingChange: setSorting,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
    });

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
                marginLeft: "2rem",
            }}
        >
            <Box
                sx={{
                    width: "100%",
                    maxWidth: "80rem",
                    maxHeight: "70vh",
                    overflowY: "auto",
                    backgroundColor: "#fff",
                    borderRadius: "8px",
                    border: "1px solid #E0E0E0",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}
            >
                <table
                    style={{
                        width: "100%",
                        borderCollapse: "collapse",
                        tableLayout: "fixed",
                    }}
                >
                    <thead>
                    {table.getHeaderGroups().map((headerGroup) => (
                        <tr key={headerGroup.id}>
                            {headerGroup.headers.map((header) => (
                                <th
                                    key={header.id}
                                    style={{
                                        background: "#F4F6F8",
                                        padding: "1rem",
                                        borderBottom: "2px solid #E0E0E0",
                                        textAlign: "left",
                                        cursor: header.column.getCanSort() ? "pointer" : "default",
                                        width: `${100 / table.getHeaderGroups()[0].headers.length}%`,
                                    }}
                                    onClick={header.column.getToggleSortingHandler()}
                                >
                                    <Typography
                                        sx={{
                                            fontSize: "1rem",
                                            fontWeight: 600,
                                            color: "#333",
                                        }}
                                    >
                                        {flexRender(header.column.columnDef.header, header.getContext())}
                                    </Typography>
                                </th>
                            ))}
                        </tr>
                    ))}
                    </thead>

                    <tbody>
                    {table.getRowModel().rows.map((row) => (
                        <tr
                            key={row.id}
                            style={{ transition: "background 0.2s" }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = "#FAFAFA")}
                            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                        >
                            {row.getVisibleCells().map((cell) => (
                                <td
                                    key={cell.id}
                                    style={{
                                        padding: "1rem",
                                        fontSize: "0.95rem",
                                        borderBottom: "1px solid #E0E0E0",
                                        color: "#3D3D3D",
                                        width: `${100 / row.getVisibleCells().length}%`, // ocupa todo el width
                                    }}
                                >
                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                </td>
                            ))}
                        </tr>
                    ))}
                    </tbody>
                </table>
            </Box>
        </Box>
    );
};


export default DataTable;

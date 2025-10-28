import { Box, Typography } from "@mui/material";
import { SortingState, flexRender, getCoreRowModel, getSortedRowModel, useReactTable } from "@tanstack/react-table";
import { FC, useState } from "react";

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
        marginLeft: {
          xs: 0,
        },
        paddingX: {
          xs: "0.25rem",
          sm: "1rem",
          lg: 0,
        },
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "80rem",
          maxHeight: {
            xs: "calc(100vh - 250px)",
            md: "70vh",
          },
          overflowX: "auto",
          overflowY: "auto",
          backgroundColor: "#fff",
          borderRadius: "8px",
          border: "1px solid #E0E0E0",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          "&::-webkit-scrollbar": {
            height: "6px",
            width: "6px",
          },
          "&::-webkit-scrollbar-track": {
            backgroundColor: "#f1f1f1",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "#888",
            borderRadius: "4px",
          },
          "&::-webkit-scrollbar-thumb:hover": {
            backgroundColor: "#555",
          },
        }}
      >
        <table
          style={{
            width: "max-content", // se ajusta al contenido
            minWidth: "100%", // pero mínimo ocupa el 100% del contenedor
            borderCollapse: "collapse",
          }}
        >
          <thead
            style={{
              position: "sticky",
              top: 0,
              zIndex: 10,
            }}
          >
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    style={{
                      background: "#F4F6F8",
                      padding: window.innerWidth < 600 ? "0.75rem 0.5rem" : "1rem",
                      borderBottom: "2px solid #E0E0E0",
                      textAlign: "left",
                      cursor: header.column.getCanSort() ? "pointer" : "default",
                      whiteSpace: "nowrap",
                      fontSize: window.innerWidth < 600 ? "0.75rem" : "inherit",
                    }}
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <Typography
                      sx={{
                        fontSize: {
                          xs: "0.75rem",
                          sm: "0.875rem",
                          md: "1rem",
                        },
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
                      padding: window.innerWidth < 600 ? "0.75rem 0.5rem" : "1rem",
                      fontSize: window.innerWidth < 600 ? "0.8rem" : "0.95rem",
                      borderBottom: "1px solid #E0E0E0",
                      color: "#3D3D3D",
                      whiteSpace: "nowrap",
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

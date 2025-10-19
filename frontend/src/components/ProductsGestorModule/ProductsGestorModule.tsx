import {ProductTableProps} from "@/utils/interfaces/components/tables.ts";
import {FC} from "react";
import {Box, Stack, Typography} from "@mui/material";
import DataTable from "@/components/DataTable/DataTable.tsx";
import EmptyList from "@/components/EmptyList/EmptyList.tsx";

export const ProductsGestorModule: FC<ProductTableProps<any>> = ({ data, columns }) => {
    return (
        <Stack className="tableContainer" height="100%" gap="4rem" marginTop="2rem">
            <Box justifyContent='center' alignContent='center' alignSelf='center' marginTop='1rem'>
                <Typography variant="h4" fontWeight={700} fontFamily={'var(--font-family)'}> Gestionar Productos </Typography>
            </Box>
            {data.length > 0 ? (
                <DataTable data={data} columns={columns} />
            ) : (
                <EmptyList iconName="User" title="Aún no hay productos" />
            )}
        </Stack>
    );
};

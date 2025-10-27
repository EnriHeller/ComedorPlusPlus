import {GestorModuleProps} from "@/utils/interfaces/components/tables.ts";
import {FC} from "react";
import {Box, Button, Stack, Typography} from "@mui/material";
import DataTable from "@/components/DataTable/DataTable.tsx";
import EmptyList from "@/components/EmptyList/EmptyList.tsx";
import Icon from "@/components/Icon/Icon.tsx";

export const GestorModule: FC<GestorModuleProps> = ({ data, columns, name, setOpenCreateModal, openCreateModal }) => {
    const isOrdersPage = name === 'pedidos';
    return (
        <Stack className="tableContainer" height="100%" gap="2rem" marginTop="2rem">
            <Box justifyContent='center' alignContent='center' alignSelf='center' marginTop='1rem'>
                <Typography variant="h4" fontWeight={700} fontFamily={'var(--font-family)'}> {`Gestionar ${name}`} </Typography>
            </Box>
            {!isOrdersPage &&
                (<Box display="flex" justifyContent="flex-end">
                        <Button
                            variant="contained"
                            startIcon={<Icon name="Plus" size={24}/>}
                            onClick={() => setOpenCreateModal(!openCreateModal)}
                            sx={{ textTransform: 'none', fontWeight: 600, fontFamily: 'var(--font-family)'}}
                        >
                            Agregar nuevo
                        </Button>
                    </Box>)}
            {data.length > 0 ? (
                <DataTable data={data} columns={columns} />
            ) : (
                <EmptyList iconName="X" title={`Aún no hay ${name}`} />
            )}
        </Stack>
    );
};

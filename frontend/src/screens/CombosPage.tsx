import AsideBar from "@/components/AsideBar/AsideBar.tsx";
import {Stack} from "@mui/material";
import {GestorModule} from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import {useEffect, useState} from "react";
import {Product} from "@/utils/interfaces/components/productCard.ts";
import {ProductsResponse} from "@/utils/interfaces/services.ts";
import {useAccessTokenGetter, useHandleResponse} from "@/services/TokenContext.tsx";
import {ColumnDef} from "@tanstack/react-table";
import {ActionsCell} from "@/components/ActionsCell/ActionsCell.tsx";
import ModalConfigs from "@/components/CustomModal/ModalConfigs.tsx";
import {combosService} from "@/services/CombosService.ts";
import {CreateProductModal} from "@/components/ProductModal/CreateProductModal.tsx";
import {EditProductModal} from "@/components/ProductModal/EditProductModal.tsx";
import {shortName} from "@/utils/helpers/shortName.ts";
import {AddProductComboModal} from "@/components/ProductModal/AddProductComboModal.tsx";
import {SnackbarShortProps, SnackType} from "@/utils/interfaces/components/SnackbarProps.ts";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs.tsx";

export const CombosPage = () => {
    const [selectedCombo, setSelectedCombo] = useState<Product>();
    const [data, setData] = useState<ProductsResponse[]>([]);
    const getToken = useAccessTokenGetter();
    const handleResponse = useHandleResponse();
    const [openCModal, setOpenCModal] = useState<boolean>(false);
    const [openEModal, setOpenEModal] = useState<boolean>(false);
    const [openAModal, setOpenAModal] = useState<boolean>(false);
    const [snackBarProps, setSnackBarProps] = useState<SnackbarShortProps>({
        open: false,
        message: '',
        type: '',
        description: '',
    });

    const showSnackbar = (message: string, type: SnackType, description = "") => {
        setSnackBarProps(prev => ({ ...prev, open: false }));
        setTimeout(() => {
            setSnackBarProps({ open: true, message, type, description });
        }, 50);
    };

    const { Modals } = ModalConfigs();

    const fetchData = async () => {
        try {
            const token = await getToken();
            const response = await combosService.getCombos(token);

            const combos = await handleResponse(response, (json) => json as ProductsResponse[]);
            setData(combos);
        } catch (err: any) {
            showSnackbar(
                'No se pudieron obtener los combos',
                'error',
                'Por favor, verifique los datos e intente nuevamente más tarde.'
            );
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleDelete = async () => {
        if (!selectedCombo?.id) return;

        try {
            const token = await getToken();
            await combosService.deleteCombo(token, selectedCombo.id);
            await fetchData();
        } catch (_e) {
            setSnackBarProps({
                open: true,
                message: 'No se pudo eliminar el producto',
                type: 'error',
                description: 'Por favor, verifique los datos e intente nuevamente más tarde.',
            });
        }
    };

    const columns: ColumnDef<any>[] = [
        {
            accessorKey: "name",
            header: "Nombre",
            cell: ({ row }) => (
                <>{shortName(row.original.name, 11)}</>
            ),
        },
        { accessorKey: "price", header: "Precio" },
        { accessorKey: "description", header: "Descripción" },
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

    return (
        <Stack
            flexDirection={'row'}
            margin={0}
            height={"100%"}
        >
            <CustomSnackbar
                description={snackBarProps.description}
                horizontal="center"
                message={snackBarProps.message}
                open={snackBarProps.open}
                type={snackBarProps.type}
                vertical="top"
                onClose={() => setSnackBarProps(prev => ({ ...prev, open: false }))}
            />
            <Modals />
            <AsideBar />
            <GestorModule
                data={data}
                columns={columns}
                name='combos'
                setOpenCreateModal={setOpenCModal}
                openCreateModal={openCModal}
            />
            <CreateProductModal
                open={openCModal}
                setOpenModal={setOpenCModal}
                type={"combo"}
                onSuccess={fetchData}
                showSnackbar={showSnackbar}
            />
            <EditProductModal
                id={selectedCombo?.id}
                open={openEModal}
                setOpenModal={setOpenEModal}
                type={"combo"}
                onSuccess={fetchData}
                showSnackbar={showSnackbar}

            />
            <AddProductComboModal
                open={openAModal}
                setOpenModal={setOpenAModal}
                type={"combo"}
                id={selectedCombo?.id}
                showSnackbar={showSnackbar}
            />

        </Stack>
    );
};

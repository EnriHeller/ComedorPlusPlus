import { Stack } from "@mui/material";
import { ColumnDef } from "@tanstack/react-table";
import { useEffect, useState } from "react";

import { ActionsCell } from "@/components/ActionsCell/ActionsCell.tsx";
import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import ModalConfigs from "@/components/CustomModal/ModalConfigs.tsx";
import { AddProductComboModal } from "@/components/ProductModal/AddProductComboModal.tsx";
import { CreateProductModal } from "@/components/ProductModal/CreateProductModal.tsx";
import { EditProductModal } from "@/components/ProductModal/EditProductModal.tsx";
import { GestorModule } from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import { ProtectedRoute } from "@/components/ProtectedStack/ProtectedStack.tsx";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs.tsx";
import { combosService } from "@/services/CombosService.ts";
import { useAccessTokenGetter, useHandleResponse, useToken } from "@/services/TokenContext.tsx";
import { PAGE_ROLES, USER_ROLES } from "@/utils/constants/UserRoles.ts";
import { shortName } from "@/utils/helpers/shortName.ts";
import { useSnackbar } from "@/utils/helpers/snackbarHelper.ts";
import { Product } from "@/utils/interfaces/components/productCard.ts";
import { ProductsResponse } from "@/utils/interfaces/services.ts";
import {GestorButton} from "@/components/ProductsGestorModule/GestorButton.tsx";
import {ComboProdModal} from "@/components/ProductModal/ComboProdModal.tsx";

export const CombosPage = () => {
  const [selectedCombo, setSelectedCombo] = useState<Product>();
  const [data, setData] = useState<ProductsResponse[]>([]);
  const getToken = useAccessTokenGetter();
  const handleResponse = useHandleResponse();
  const [openCModal, setOpenCModal] = useState<boolean>(false);
  const [openEModal, setOpenEModal] = useState<boolean>(false);
  const [openAModal, setOpenAModal] = useState<boolean>(false);
  const [openPModal, setOpenPModal] = useState<boolean>(false);
  const { snackBarProps, showSnackbar, closeSnackbar } = useSnackbar();
  const [tokenState] = useToken();
  const roleKey = tokenState.state === "LOGGED_IN" ? tokenState.tokens.role : USER_ROLES.NONE.key;
  const { Modals } = ModalConfigs();

  const fetchData = async () => {
    try {
      const token = await getToken();
      const response = await combosService.getCombos(token);

      const combos = await handleResponse(response, (json) => json as ProductsResponse[]);
      setData(combos);
    } catch (err: any) {
      showSnackbar(
        "No se pudieron obtener los combos",
        "error",
        "Por favor, verifique los datos e intente nuevamente más tarde.",
      );
    }
  };

    const handleOnClick = ({row} :any) => {
        setOpenPModal(!openPModal);
        setSelectedCombo(row.original);
    }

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
      showSnackbar(
        "No se pudo eliminar el combo",
        "error",
        "Por favor, verifique los datos e intente nuevamente más tarde.",
      );
    }
  };

  const columns: ColumnDef<any>[] = [
    { accessorKey: "id", header: "ID" },
    {
      accessorKey: "name",
      header: "Nombre",
      cell: ({ row }) => <> {row.original.name ? shortName(row.original.name, 11) : '-'}</>,
    },
    { accessorKey: "price", header: "Precio" },
    {
        accessorKey: "description",
        header: "Descripción",
        cell: ({ row }) => <>{row.original.description ? shortName(row.original.description, 11) : '-'}</>,
    },
    { accessorKey: "photoUrl", header: "Imagen", cell: ({ row }) => <>{row.original.photoUrl ? shortName(row.original.photoUrl, 11) : '-'}</> },
    {
          accessorKey: "products",
          header: "Productos",
          cell: ({ row }) =>
                  <GestorButton
                      onClick={() => handleOnClick({ row })}
                      text={'Ver productos'}
                  />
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

  return (
    <Stack flexDirection={"row"} margin={0} height={"100%"}>
      <CustomSnackbar
        description={snackBarProps.description}
        horizontal="center"
        message={snackBarProps.message}
        open={snackBarProps.open}
        type={snackBarProps.type}
        vertical="top"
        onClose={closeSnackbar}
      />
      <Modals />
      <ResponsiveAside />
      <ProtectedRoute userRole={roleKey} allowedRoles={PAGE_ROLES.COMBOS_GESTOR}>
        <GestorModule
          data={data}
          columns={columns}
          name="combos"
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
          <ComboProdModal open={openPModal} setOpenModal={setOpenPModal} setSelectedProduct={setSelectedCombo} id={selectedCombo?.id}/>
      </ProtectedRoute>
    </Stack>
  );
};

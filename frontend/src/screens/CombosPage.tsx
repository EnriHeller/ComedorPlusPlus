import { Stack } from "@mui/material";
import { useEffect, useState } from "react";

import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import ModalConfigs from "@/components/CustomModal/ModalConfigs.tsx";
import { AddProductComboModal } from "@/components/ProductModal/AddProductComboModal.tsx";
import { ComboProdModal } from "@/components/ProductModal/ComboProdModal.tsx";
import { UpdateProductModal } from "@/components/ProductModal/UpdateProductModal.tsx";
import { GestorModule } from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import { ProtectedRoute } from "@/components/ProtectedStack/ProtectedStack.tsx";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs.tsx";
import { combosService } from "@/services/CombosService.ts";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext.tsx";
import { getCombosColumns } from "@/utils/columns/combosColumns.tsx";
import { PAGE_ROLES } from "@/utils/constants/UserRoles.ts";
import { ComponentType, ModalType } from "@/utils/constants/mappings.ts";
import { fetchDataWithSnackbar } from "@/utils/helpers/fetchData.ts";
import { useUserRole } from "@/utils/helpers/getRole.ts";
import { handleDeleteWithSnackbar } from "@/utils/helpers/handlers.ts";
import { useSnackbar } from "@/utils/helpers/snackbarHelper.ts";
import { Product } from "@/utils/interfaces/components/cards.ts";
import type { ProductsResponse } from "@/utils/interfaces/services/product";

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
  const roleKey = useUserRole();
  const { Modals } = ModalConfigs();
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    await fetchDataWithSnackbar<ProductsResponse>(
      getToken,
      handleResponse,
      (token) => combosService.getCombos(token),
      setData,
      showSnackbar,
      "No se pudieron obtener los combos",
    );
    setLoading(false);
  };

  const handleOnClick = ({ row }: any) => {
    setOpenPModal(!openPModal);
    setSelectedCombo(row.original);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = (comboId: number) =>
    handleDeleteWithSnackbar(
      getToken,
      (token, id) => combosService.deleteCombo(token, String(id)),
      comboId,
      fetchData,
      showSnackbar,
      "No se pudo eliminar el combo",
    );

  const columns = getCombosColumns(
    handleOnClick,
    handleDelete,
    setSelectedCombo,
    setOpenEModal,
    openEModal,
    setOpenAModal,
    openAModal,
  );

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
          loading={loading}
        />
        <UpdateProductModal
          open={openCModal}
          setOpenModal={setOpenCModal}
          type={ComponentType.COMBO}
          onSuccess={fetchData}
          showSnackbar={showSnackbar}
          mode={ModalType.CREATE}
        />
        <UpdateProductModal
          id={String(selectedCombo?.id)}
          open={openEModal}
          setOpenModal={setOpenEModal}
          type={ComponentType.COMBO}
          onSuccess={fetchData}
          showSnackbar={showSnackbar}
          mode={ModalType.EDIT}
        />
        <AddProductComboModal
          open={openAModal}
          setOpenModal={setOpenAModal}
          type={ComponentType.COMBO}
          id={selectedCombo?.id}
          showSnackbar={showSnackbar}
        />
        <ComboProdModal
          open={openPModal}
          setOpenModal={setOpenPModal}
          setSelectedProduct={setSelectedCombo}
          id={selectedCombo?.id}
        />
      </ProtectedRoute>
    </Stack>
  );
};

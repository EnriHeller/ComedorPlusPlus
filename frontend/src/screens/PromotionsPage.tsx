import { Box, Stack } from "@mui/material";
import { useEffect, useState } from "react";

import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import ModalConfigs from "@/components/CustomModal/ModalConfigs.tsx";
import { GestorModule } from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import { PromotionModal } from "@/components/PromotionModal";
import { ProtectedRoute } from "@/components/ProtectedStack/ProtectedStack.tsx";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs.tsx";
import { promotionService } from "@/services/PromotionsService.ts";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext.tsx";
import { getPromotionsColumns } from "@/utils/columns/promotionsColumns.tsx";
import { PAGE_ROLES } from "@/utils/constants/UserRoles.ts";
import { fetchDataWithSnackbar } from "@/utils/helpers/fetchData.ts";
import { useUserRole } from "@/utils/helpers/getRole.ts";
import { handleDeleteWithSnackbar } from "@/utils/helpers/handlers.ts";
import { useSnackbar } from "@/utils/helpers/snackbarHelper.ts";
import { PromotionRes } from "@/utils/interfaces/services.ts";

export const PromotionsPage = () => {
  const [selectedPromo, setSelectedPromo] = useState<PromotionRes>();
  const [data, setData] = useState<PromotionRes[]>([]);
  const getToken = useAccessTokenGetter();
  const handleResponse = useHandleResponse();
  const [openCModal, setOpenCModal] = useState<boolean>(false);
  const { snackBarProps, showSnackbar, closeSnackbar } = useSnackbar();
  const { Modals } = ModalConfigs();
  const roleKey = useUserRole();
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    await fetchDataWithSnackbar<PromotionRes>(
      getToken,
      handleResponse,
      (token) => promotionService.getPromotions(token),
      setData,
      showSnackbar,
      "No se pudieron obtener las promociones",
    );
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = () =>
    handleDeleteWithSnackbar(
      getToken,
      (token, id) => promotionService.deletePromotion(token, String(id)),
      selectedPromo?.id,
      fetchData,
      showSnackbar,
      "No se pudo eliminar la promoción",
    );

  const columns = getPromotionsColumns(handleDelete, setSelectedPromo);

  return (
    <Stack flexDirection={{ xs: "column", sm: "row" }} height="100%" width="100%">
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
      <ProtectedRoute userRole={roleKey} allowedRoles={PAGE_ROLES.SALES_GESTOR}>
        <Box
          sx={{
            flex: 1,
            width: "100%",
            overflow: "auto",
            minWidth: 0,
          }}
        >
          <GestorModule
            data={data}
            columns={columns}
            name="promociones"
            setOpenCreateModal={setOpenCModal}
            openCreateModal={openCModal}
            loading={loading}
          />
          <PromotionModal
            setOpenModal={setOpenCModal}
            open={openCModal}
            isCreate={true}
            showSnackbar={showSnackbar}
            onSuccess={fetchData}
          />
        </Box>
      </ProtectedRoute>
    </Stack>
  );
};

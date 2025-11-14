import { Box, Stack } from "@mui/material";
import {useEffect, useState} from "react";

import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import { GestorModule } from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import { ProtectedRoute } from "@/components/ProtectedStack/ProtectedStack.tsx";
import { PAGE_ROLES } from "@/utils/constants/UserRoles.ts";
import { useUserRole } from "@/utils/helpers/getRole.ts";
import {PromotionRes} from "@/utils/interfaces/services.ts";
import {useAccessTokenGetter, useHandleResponse} from "@/services/TokenContext.tsx";
import {useSnackbar} from "@/utils/helpers/snackbarHelper.ts";
import ModalConfigs from "@/components/CustomModal/ModalConfigs.tsx";
import {fetchDataWithSnackbar} from "@/utils/helpers/fetchData.ts";
import {handleDeleteWithSnackbar} from "@/utils/helpers/handlers.ts";
import {promotionService} from "@/services/PromotionsService.ts";
import {getPromotionsColumns} from "@/utils/columns/promotionsColumns.tsx";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs.tsx";
import {PromotionModal} from "@/components/PromotionModal";

export const PromotionsPage = () => {
    const [selectedPromo, setSelectedPromo] = useState<PromotionRes>();
    const [data, setData] = useState<PromotionRes[]>([]);
    const getToken = useAccessTokenGetter();
    const handleResponse = useHandleResponse();
    const [openCModal, setOpenCModal] = useState<boolean>(false);
    const { snackBarProps, showSnackbar, closeSnackbar } = useSnackbar();
    const { Modals } = ModalConfigs();
    const roleKey = useUserRole();
    const fetchData = async () =>
        fetchDataWithSnackbar<PromotionRes>(
            getToken,
            handleResponse,
            (token) => promotionService.getPromotions(token),
            setData,
            showSnackbar,
            "No se pudieron obtener las promociones",
        );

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

    const columns = getPromotionsColumns(handleDelete, setSelectedPromo)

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
          />
            <PromotionModal
                setOpenModal={setOpenCModal}
                open={openCModal}
                isCreate={true}
                showSnackbar={showSnackbar}
            />
        </Box>
      </ProtectedRoute>
    </Stack>
  );
};

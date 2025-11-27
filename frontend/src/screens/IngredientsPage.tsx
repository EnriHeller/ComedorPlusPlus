import { Box, Stack } from "@mui/material";
import { useEffect, useState } from "react";

import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import ModalConfigs from "@/components/CustomModal/ModalConfigs";
import { IngredientModal } from "@/components/IngredientModal/IngredientModal.tsx";
import { GestorModule } from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import { ProtectedRoute } from "@/components/ProtectedStack/ProtectedStack.tsx";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs.tsx";
import { ingredientsService } from "@/services/IngredientService";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext";
import { getIngredientsColumns } from "@/utils/columns/ingredientsColumns.tsx";
import { PAGE_ROLES } from "@/utils/constants/UserRoles.ts";
import { ModalType } from "@/utils/constants/mappings.ts";
import { fetchDataWithSnackbar } from "@/utils/helpers/fetchData.ts";
import { useUserRole } from "@/utils/helpers/getRole.ts";
import { handleDeleteWithSnackbar } from "@/utils/helpers/handlers.ts";
import { useSnackbar } from "@/utils/helpers/snackbarHelper.ts";
import { Ingredient } from "@/utils/interfaces/components/cards.ts";
import type { IngredientsResponse } from "@/utils/interfaces/services/ingredient";

export const IngredientsPage = () => {
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient>();
  const [data, setData] = useState<IngredientsResponse[]>([]);
  const getToken = useAccessTokenGetter();
  const handleResponse = useHandleResponse();
  const [openCModal, setOpenCModal] = useState<boolean>(false);
  const [openEModal, setOpenEModal] = useState<boolean>(false);
  const { Modals } = ModalConfigs();
  const { snackBarProps, showSnackbar, closeSnackbar } = useSnackbar();
  const roleKey = useUserRole();
  const [loading, setLoading] = useState(true);

  const fetchIngredients = async () => {
    setLoading(true);
    await fetchDataWithSnackbar<IngredientsResponse>(
      getToken,
      handleResponse,
      (token) => ingredientsService.getIngredients(token),
      setData,
      showSnackbar,
      "No se pudieron obtener los ingredientes",
    );
    setLoading(false);
  };

  useEffect(() => {
    fetchIngredients();
  }, []);

  const handleDelete = (ingredientId: number) =>
    handleDeleteWithSnackbar(
      getToken,
      (token, id) => ingredientsService.deleteIngredient(token, String(id)),
      ingredientId,
      fetchIngredients,
      showSnackbar,
      "No se pudo eliminar el ingrediente",
    );

  const columns = getIngredientsColumns(handleDelete, setSelectedIngredient, setOpenEModal, openEModal);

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
      <ProtectedRoute userRole={roleKey} allowedRoles={PAGE_ROLES.INGREDIENTS_GESTOR}>
        <Box
          sx={{
            flex: 1,
            width: "100%",
            overflow: "auto",
            minWidth: 0,
            paddingX: "2rem",
          }}
        >
          <GestorModule
            data={data}
            columns={columns}
            name="ingredientes"
            setOpenCreateModal={setOpenCModal}
            openCreateModal={openCModal}
            loading={loading}
          />
        </Box>
        <IngredientModal
          open={openCModal}
          setOpenModal={setOpenCModal}
          mode={ModalType.CREATE}
          onSuccess={fetchIngredients}
          showSnackbar={showSnackbar}
        />
        <IngredientModal
          id={String(selectedIngredient?.id)}
          open={openEModal}
          setOpenModal={setOpenEModal}
          mode={ModalType.EDIT}
          onSuccess={fetchIngredients}
          showSnackbar={showSnackbar}
        />
      </ProtectedRoute>
    </Stack>
  );
};

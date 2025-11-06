import { Box, Stack } from "@mui/material";
import { useEffect, useState } from "react";
import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import ModalConfigs from "@/components/CustomModal/ModalConfigs";
import { IngredientModal } from "@/components/IngredientModal/IngredientModal.tsx";
import { GestorModule } from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import { ProtectedRoute } from "@/components/ProtectedStack/ProtectedStack.tsx";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs.tsx";
import { ingredientsService } from "@/services/IngredientService";
import { useAccessTokenGetter, useHandleResponse, useToken } from "@/services/TokenContext";
import { PAGE_ROLES, USER_ROLES } from "@/utils/constants/UserRoles.ts";
import { ModalType } from "@/utils/constants/mappings.ts";
import { fetchDataWithSnackbar } from "@/utils/helpers/fetchData.ts";
import { useSnackbar } from "@/utils/helpers/snackbarHelper.ts";
import { Ingredient } from "@/utils/interfaces/components/cards.ts";
import { IngredientsResponse } from "@/utils/interfaces/services";
import {getIngredientsColumns} from "@/utils/columns/ingredientsColumns.tsx";
import {handleDeleteWithSnackbar} from "@/utils/helpers/handlers.ts";

export const IngredientsPage = () => {
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient>();
  const [data, setData] = useState<IngredientsResponse[]>([]);
  const getToken = useAccessTokenGetter();
  const handleResponse = useHandleResponse();
  const [openCModal, setOpenCModal] = useState<boolean>(false);
  const [openEModal, setOpenEModal] = useState<boolean>(false);
  const { Modals } = ModalConfigs();
  const { snackBarProps, showSnackbar, closeSnackbar } = useSnackbar();
  const [tokenState] = useToken();
  const roleKey = tokenState.state === "LOGGED_IN" ? tokenState.tokens.role : USER_ROLES.NONE.key;
  const fetchIngredients = async () =>
    fetchDataWithSnackbar<IngredientsResponse>(
      getToken,
      handleResponse,
      (token) => ingredientsService.getIngredients(token),
      setData,
      showSnackbar,
      "No se pudieron obtener los ingredientes",
    );

  useEffect(() => {
    fetchIngredients();
  }, []);

    const handleDelete = () =>
        handleDeleteWithSnackbar(
            getToken,
            (token, id) => ingredientsService.deleteIngredient(token, String(id)),
            selectedIngredient?.id,
            fetchIngredients,
            showSnackbar,
            "No se pudo eliminar el ingrediente"
        );

  const columns = getIngredientsColumns(
      handleDelete,
      setSelectedIngredient,
      setOpenEModal,
      openEModal
  )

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

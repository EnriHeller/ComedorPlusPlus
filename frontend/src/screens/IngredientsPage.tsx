import { Box, Stack } from "@mui/material";
import { ColumnDef } from "@tanstack/react-table";
import { useEffect, useState } from "react";

import { ActionsCell } from "@/components/ActionsCell/ActionsCell.tsx";
import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import ModalConfigs from "@/components/CustomModal/ModalConfigs";
import { CreateIngredientModal } from "@/components/IngredientModal/CreateIngredientModal";
import { EditIngredientModal } from "@/components/IngredientModal/EditIngredientModal.tsx";
import { GestorModule } from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import { ProtectedRoute } from "@/components/ProtectedStack/ProtectedStack.tsx";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs.tsx";
import { ingredientsService } from "@/services/IngredientService";
import { useAccessTokenGetter, useHandleResponse, useToken } from "@/services/TokenContext";
import { PAGE_ROLES, USER_ROLES } from "@/utils/constants/UserRoles.ts";
import { shortName } from "@/utils/helpers/shortName.ts";
import { useSnackbar } from "@/utils/helpers/snackbarHelper.ts";
import { Ingredient } from "@/utils/interfaces/components/ingredientCard";
import { IngredientsResponse } from "@/utils/interfaces/services";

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

  const fetchIngredients = async () => {
    try {
      const token = await getToken();
      const response = await ingredientsService.getIngredients(token);
      const ingredients = await handleResponse(response, (json) => json as IngredientsResponse[]);
      setData(ingredients);
    } catch (err) {
      showSnackbar(
        "No se pudieron obtener los ingredientes",
        "error",
        "Por favor, verifique los datos e intente nuevamente más tarde.",
      );
    }
  };

  useEffect(() => {
    fetchIngredients();
  }, []);

  const handleDelete = async () => {
    if (!selectedIngredient?.id) return;

    try {
      const token = await getToken();
      await ingredientsService.deleteIngredient(token, selectedIngredient.id);
      await fetchIngredients();
    } catch (_e) {
      showSnackbar(
        "No se pudo eliminar el ingrediente",
        "error",
        "Por favor, verifique los datos e intente nuevamente más tarde.",
      );
    }
  };

  const columns: ColumnDef<IngredientsResponse>[] = [
    { accessorKey: "name", header: "Nombre", cell: ({ row }) => <>{shortName(row.original.name, 11)}</> },
    { accessorKey: "quantity", header: "Stock" },
    {
      accessorKey: "actions",
      header: "Acciones",
      cell: ({ row }) => (
        <ActionsCell
          row={row}
          handleDelete={handleDelete}
          setSelectedProduct={setSelectedIngredient}
          setOpenEModal={setOpenEModal}
          openEModal={openEModal}
        />
      ),
    },
  ];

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
        <CreateIngredientModal
          open={openCModal}
          setOpenModal={setOpenCModal}
          type={"ingredient"}
          onSuccess={fetchIngredients}
          showSnackbar={showSnackbar}
        />
        <EditIngredientModal
          id={selectedIngredient?.id}
          open={openEModal}
          setOpenModal={setOpenEModal}
          type={"ingredient"}
          onSuccess={fetchIngredients}
          showSnackbar={showSnackbar}
        />
      </ProtectedRoute>
    </Stack>
  );
};

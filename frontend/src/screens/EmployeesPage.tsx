import { Box, Stack } from "@mui/material";
import { useEffect, useState } from "react";

import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import { GestorModule } from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import { ProtectedRoute } from "@/components/ProtectedStack/ProtectedStack.tsx";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs.tsx";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext.tsx";
import { userManagementService } from "@/services/userManagementService.ts";
import { getEmployeesColumns } from "@/utils/columns/employeesColumns.tsx";
import { PAGE_ROLES } from "@/utils/constants/UserRoles.ts";
import { fetchDataWithSnackbar } from "@/utils/helpers/fetchData.ts";
import { useUserId, useUserRole } from "@/utils/helpers/getRole.ts";
import { useSnackbar } from "@/utils/helpers/snackbarHelper.ts";
import type { UsersResponse } from "@/utils/interfaces/services/user";

export const EmployeesPage = () => {
  const handleResponse = useHandleResponse();
  const { snackBarProps, showSnackbar, closeSnackbar } = useSnackbar();
  const [data, setData] = useState<UsersResponse[]>([]);
  const getToken = useAccessTokenGetter();
  const roleKey = useUserRole();
  const userId = useUserId();
  const fetchData = async () =>
    fetchDataWithSnackbar<UsersResponse>(
      getToken,
      handleResponse,
      (token) => userManagementService.getUsers(token),
      (users) => setData(users.filter((user) => String(user.id) !== String(userId))),
      showSnackbar,
      "No se pudieron obtener los usuarios",
    );

  const handleRoleChange = async (id: string, role: string) => {
    try {
      const token = await getToken();
      await userManagementService.updateUserRole(token, id, role);
      await fetchData();
    } catch {
      showSnackbar(
        "Error al cambiar el rol",
        "error",
        "Por favor, verifique los datos e intente nuevamente más tarde.",
      );
    }
  };

  const columns = getEmployeesColumns(handleRoleChange);

  useEffect(() => {
    fetchData();
  }, []);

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
      <ResponsiveAside />
      <ProtectedRoute userRole={roleKey} allowedRoles={PAGE_ROLES.EMPLOYEES_GESTOR}>
        <Box
          sx={{
            flex: 1,
            width: "100%",
            overflow: "auto",
            minWidth: 0,
          }}
        >
          <GestorModule data={data} columns={columns} name="empleados" />
        </Box>
      </ProtectedRoute>
    </Stack>
  );
};

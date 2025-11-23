import { Box, Button, Stack, Typography } from "@mui/material";
import { FC } from "react";

import DataTable from "@/components/DataTable/DataTable.tsx";
import EmptyList from "@/components/EmptyList/EmptyList.tsx";
import Icon from "@/components/Icon/Icon.tsx";
import LoadingOverlay from "@/components/LoadingSpinner/LoadingOverlay";
import { GestorModuleProps } from "@/utils/interfaces/components/tables.ts";

export const GestorModule: FC<GestorModuleProps> = ({
  data,
  columns,
  name,
  setOpenCreateModal,
  openCreateModal,
  loading = false,
}) => {
  const isOrdersPage = name === "pedidos";
  const isEmployeesPage = name == "empleados";
  const showButton = !isEmployeesPage && !isOrdersPage;
  return (
    <>
      <LoadingOverlay open={loading} message={`Cargando ${name}...`} />
      <Stack
        className="tableContainer"
        width="100%"
        gap={{ xs: "1rem", md: "2rem" }}
        marginTop={{ xs: "1rem", md: "2rem" }}
        padding={{ xs: "0 1rem", sm: "0 1.5rem", md: "0" }}
        sx={{ minHeight: "100%" }}
      >
        <Box justifyContent="center" alignContent="center" alignSelf="center" marginTop={{ xs: "0.5rem", md: "1rem" }}>
          <Typography
            variant="h4"
            fontWeight={700}
            fontFamily={"var(--font-family)"}
            sx={{
              fontSize: { xs: "1.5rem", sm: "2rem", md: "2.125rem" },
            }}
          >
            {`Gestionar ${name}`}
          </Typography>
        </Box>
        {showButton && (
          <Box display="flex" justifyContent="center" width="100%">
            <Button
              variant="contained"
              startIcon={<Icon name="Plus" size={24} />}
              onClick={() => setOpenCreateModal && setOpenCreateModal(!openCreateModal)}
              sx={{
                textTransform: "none",
                fontWeight: 600,
                fontFamily: "var(--font-family)",
                width: { xs: "100%", sm: "auto" },
                maxWidth: { xs: "20rem", sm: "none" },
              }}
            >
              Agregar nuevo
            </Button>
          </Box>
        )}
        {data.length > 0 ? (
          <DataTable data={data} columns={columns} />
        ) : (
          <EmptyList iconName="X" title={`Aún no hay ${name}`} />
        )}
      </Stack>
    </>
  );
};

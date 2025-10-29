import { Box, Button, Stack } from "@mui/material";
import { ColumnDef } from "@tanstack/react-table";
import { useEffect, useState } from "react";

import { ActionsCell } from "@/components/ActionsCell/ActionsCell.tsx";
import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import ModalConfigs from "@/components/CustomModal/ModalConfigs.tsx";
import { CreateProductModal } from "@/components/ProductModal/CreateProductModal.tsx";
import { EditProductModal } from "@/components/ProductModal/EditProductModal.tsx";
import { IngredientsProdModal } from "@/components/ProductModal/IngredientsProdModal.tsx";
import { GestorModule } from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import { ProtectedRoute } from "@/components/ProtectedStack/ProtectedStack.tsx";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs.tsx";
import { productsService } from "@/services/ProductService.ts";
import { useAccessTokenGetter, useHandleResponse, useToken } from "@/services/TokenContext.tsx";
import { PAGE_ROLES, USER_ROLES } from "@/utils/constants/UserRoles.ts";
import { PRODUCT_TYPE, ProductType } from "@/utils/constants/mappings.ts";
import { shortName } from "@/utils/helpers/shortName.ts";
import { useSnackbar } from "@/utils/helpers/snackbarHelper.ts";
import { Product } from "@/utils/interfaces/components/productCard.ts";
import { ProductsResponse } from "@/utils/interfaces/services";

export const ProductsPage = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product>();
  const [data, setData] = useState<ProductsResponse[]>([]);
  const getToken = useAccessTokenGetter();
  const handleResponse = useHandleResponse();
  const [openCModal, setOpenCModal] = useState<boolean>(false);
  const [openEModal, setOpenEModal] = useState<boolean>(false);
  const [openIModal, setOpenIModal] = useState<boolean>(false);
  const { snackBarProps, showSnackbar, closeSnackbar } = useSnackbar();
  const { Modals } = ModalConfigs();
  const [tokenState] = useToken();
  const roleKey = tokenState.state === "LOGGED_IN" ? tokenState.tokens.role : USER_ROLES.NONE.key;

  const fetchData = async () => {
    try {
      const token = await getToken();
      const response = await productsService.getProducts(token);

      const products = await handleResponse(response, (json) => json as ProductsResponse[]);
      setData(products);
    } catch (err) {
      showSnackbar(
        "No se pudieron obtener los productos",
        "error",
        "Por favor, verifique los datos e intente nuevamente más tarde.",
      );
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async () => {
    if (!selectedProduct?.id) return;

    try {
      const token = await getToken();
      await productsService.deleteProduct(token, selectedProduct.id);
    } catch (_e) {
      showSnackbar(
        "No se pudo eliminar el producto",
        "error",
        "Por favor, verifique los datos e intente nuevamente más tarde.",
      );
    }
  };

  const columns: ColumnDef<any>[] = [
    { accessorKey: "id", header: "ID" },
    { accessorKey: "name", header: "Nombre", cell: ({ row }) => <>{shortName(row.original.name, 11)}</> },
    { accessorKey: "price", header: "Precio" },
    { accessorKey: "stock", header: "Stock" },
    {
      accessorKey: "description",
      header: "Descripción",
      cell: ({ row }) => <>{shortName(row.original.description, 11)}</>,
    },
    {
      accessorKey: "type",
      header: "Tipo",
      cell: ({ row }) => PRODUCT_TYPE[row.original.type as ProductType],
    },
    { accessorKey: "photoUrl", header: "Imagen", cell: ({ row }) => <>{shortName(row.original.photoUrl, 11)}</> },
    {
      accessorKey: "ingredients",
      header: "Ingredientes",
      cell: ({ row }) =>
        row.original.type == "PREPARED" && (
          <Button
            sx={{
              width: "7rem",
              background: "rgba(156, 163, 175, 0.1) !important",
              border: "1px solid #9ca3af !important",
              borderRadius: "20px !important",
              padding: "6px 16px !important",
              transform: "none !important",
              color: "#9ca3af !important",
              textTransform: "none !important",
              fontWeight: 500,
              fontSize: "12px",
              fontFamily: "var(--font-family) !important",
              "&:hover": {
                backgroundColor: "rgba(156, 163, 175, 0.2) !important",
                transform: "none !important",
                boxShadow: "0 4px 12px rgba(156, 163, 175, 0.3) !important",
              },
            }}
            onClick={() => {
              setOpenIModal(!openIModal);
              setSelectedProduct(row.original);
            }}
          >
            Ver Ingredientes
          </Button>
        ),
    },
    {
      accessorKey: "actions",
      header: "Acciones",
      cell: ({ row }) => (
        <ActionsCell
          row={row}
          handleDelete={handleDelete}
          setSelectedProduct={setSelectedProduct}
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
      <ProtectedRoute userRole={roleKey} allowedRoles={PAGE_ROLES.PRODUCTS_GESTOR}>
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
            name="productos"
            setOpenCreateModal={setOpenCModal}
            openCreateModal={openCModal}
          />
        </Box>
        <CreateProductModal
          open={openCModal}
          setOpenModal={setOpenCModal}
          type={"product"}
          onSuccess={fetchData}
          showSnackbar={showSnackbar}
        />
        <EditProductModal
          id={selectedProduct?.id}
          open={openEModal}
          setOpenModal={setOpenEModal}
          type={"product"}
          onSuccess={fetchData}
          showSnackbar={showSnackbar}
        />
        <IngredientsProdModal
          open={openIModal}
          setSelectedProduct={setSelectedProduct}
          setOpenModal={setOpenIModal}
          id={selectedProduct?.id}
        />
      </ProtectedRoute>
    </Stack>
  );
};

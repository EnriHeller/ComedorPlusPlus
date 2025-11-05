import { Box, Stack } from "@mui/material";
import { ColumnDef } from "@tanstack/react-table";
import { useEffect, useState } from "react";

import { ActionsCell } from "@/components/ActionsCell/ActionsCell.tsx";
import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import ModalConfigs from "@/components/CustomModal/ModalConfigs.tsx";
import { CreateProductModal } from "@/components/ProductModal/CreateProductModal.tsx";
import { EditProductModal } from "@/components/ProductModal/EditProductModal.tsx";
import { IngredientsProdModal } from "@/components/ProductModal/IngredientsProdModal.tsx";
import { GestorButton } from "@/components/ProductsGestorModule/GestorButton.tsx";
import { GestorModule } from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import { ProtectedRoute } from "@/components/ProtectedStack/ProtectedStack.tsx";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs.tsx";
import { productsService } from "@/services/ProductService.ts";
import { useAccessTokenGetter, useHandleResponse, useToken } from "@/services/TokenContext.tsx";
import { PAGE_ROLES, USER_ROLES } from "@/utils/constants/UserRoles.ts";
import { PRODUCT_TYPE, ProductType } from "@/utils/constants/mappings.ts";
import { shortName } from "@/utils/helpers/shortName.ts";
import { useSnackbar } from "@/utils/helpers/snackbarHelper.ts";
import { Product } from "@/utils/interfaces/components/cards.ts";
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

  const handleOnClick = ({ row }: any) => {
    setOpenIModal(!openIModal);
    setSelectedProduct(row.original);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async () => {
    if (!selectedProduct?.id) return;

    try {
      const token = await getToken();
      await productsService.deleteProduct(token, selectedProduct.id);
      await fetchData(); // Actualizar la tabla después de eliminar
      showSnackbar("Producto eliminado", "success", "El producto se eliminó correctamente.");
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
    {
      accessorKey: "name",
      header: "Nombre",
      cell: ({ row }) => <> {row.original.name ? shortName(row.original.name, 11) : "-"}</>,
    },
    { accessorKey: "price", header: "Precio" },
    { accessorKey: "stock", header: "Stock" },
    {
      accessorKey: "description",
      header: "Descripción",
      cell: ({ row }) => <>{row.original.description ? shortName(row.original.description, 11) : "-"}</>,
    },
    {
      accessorKey: "type",
      header: "Tipo",
      cell: ({ row }) => PRODUCT_TYPE[row.original.type as ProductType],
    },
    {
      accessorKey: "photoUrl",
      header: "Imagen",
      cell: ({ row }) => <>{row.original.photoUrl ? shortName(row.original.photoUrl, 11) : "-"}</>,
    },
    {
      accessorKey: "ingredients",
      header: "Ingredientes",
      cell: ({ row }) =>
        row.original.type == "PREPARED" && (
          <GestorButton onClick={() => handleOnClick({ row })} text="Ver ingredientes" />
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

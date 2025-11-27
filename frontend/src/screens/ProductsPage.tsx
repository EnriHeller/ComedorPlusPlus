import { Box, Stack } from "@mui/material";
import { useEffect, useState } from "react";

import ResponsiveAside from "@/components/AsideBar/ResponsiveAside.tsx";
import ModalConfigs from "@/components/CustomModal/ModalConfigs.tsx";
import { IngredientsProdModal } from "@/components/ProductModal/IngredientsProdModal.tsx";
import { UpdateProductModal } from "@/components/ProductModal/UpdateProductModal.tsx";
import { GestorModule } from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import { ProtectedRoute } from "@/components/ProtectedStack/ProtectedStack.tsx";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs.tsx";
import { productsService } from "@/services/ProductService.ts";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext.tsx";
import { getProductsColumns } from "@/utils/columns/productsColumns.tsx";
import { PAGE_ROLES } from "@/utils/constants/UserRoles.ts";
import { ComponentType, ModalType } from "@/utils/constants/mappings.ts";
import { fetchDataWithSnackbar } from "@/utils/helpers/fetchData.ts";
import { useUserRole } from "@/utils/helpers/getRole.ts";
import { handleDeleteWithSnackbar } from "@/utils/helpers/handlers.ts";
import { useSnackbar } from "@/utils/helpers/snackbarHelper.ts";
import { Product } from "@/utils/interfaces/components/cards.ts";
import type { ProductsResponse } from "@/utils/interfaces/services/product";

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
  const roleKey = useUserRole();
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    await fetchDataWithSnackbar<ProductsResponse>(
      getToken,
      handleResponse,
      (token) => productsService.getProducts(token),
      setData,
      showSnackbar,
      "No se pudieron obtener los productos",
    );
    setLoading(false);
  };

  const handleOnClick = ({ row }: any) => {
    setOpenIModal(!openIModal);
    setSelectedProduct(row.original);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = (productId: number) =>
    handleDeleteWithSnackbar(
      getToken,
      (token, id) => productsService.deleteProduct(token, String(id)),
      productId,
      fetchData,
      showSnackbar,
      "No se pudo eliminar el producto",
    );

  const columns = getProductsColumns(handleOnClick, handleDelete, setSelectedProduct, setOpenEModal, openEModal);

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
            loading={loading}
          />
        </Box>
        <UpdateProductModal
          open={openCModal}
          setOpenModal={setOpenCModal}
          type={ComponentType.PRODUCT}
          onSuccess={fetchData}
          showSnackbar={showSnackbar}
          mode={ModalType.CREATE}
        />
        <UpdateProductModal
          id={String(selectedProduct?.id)}
          open={openEModal}
          setOpenModal={setOpenEModal}
          type={ComponentType.PRODUCT}
          onSuccess={fetchData}
          showSnackbar={showSnackbar}
          mode={ModalType.EDIT}
          initialProductType={selectedProduct?.type}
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

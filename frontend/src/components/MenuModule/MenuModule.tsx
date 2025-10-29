import { Box, Grid, Stack } from "@mui/material";
import { useEffect, useState } from "react";

import PromoCarousel from "@/components/Carousel/PromoCarousel.tsx";
import { CartButton, CartDrawer } from "@/components/ProductCard/CartButton.tsx";
import ProductCard from "@/components/ProductCard/ProductCard.tsx";
import SearchBar from "@/components/SearchBar/SearchBar.tsx";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs.tsx";
import { combosService } from "@/services/CombosService.ts";
import { productsService } from "@/services/ProductService.ts";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext.tsx";
import { useSnackbar } from "@/utils/helpers/snackbarHelper.ts";
import { useDebounce } from "@/utils/helpers/useDeboucedSearch.ts";
import { ProductsResponse } from "@/utils/interfaces/services.ts";

import ModalConfigs from "../CustomModal/ModalConfigs";
import { ProductModal } from "../ProductModal/ProductModal";

const MenuModule = () => {
  const [products, setProducts] = useState<ProductsResponse[] | undefined>(undefined);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery, 500);
  const getToken = useAccessTokenGetter();
  const [openProductModal, setOpenProductModal] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const { Modals } = ModalConfigs();
  const handleResponse = useHandleResponse();
  const { snackBarProps, showSnackbar, closeSnackbar } = useSnackbar();

  const fetchData = async (filter?: string) => {
    try {
      setProducts([]);
      const token = await getToken();
      const [productsRes, combosRes] = await Promise.all([
        productsService.getProducts(token, filter),
        combosService.getCombos(token, filter),
      ]);

        const fetchedProducts = (await handleResponse(productsRes, (json) => json as ProductsResponse[]))?.map(p => ({
            ...p,
            _category: 'product'
        }));

        const fetchedCombos = (await handleResponse(combosRes, (json) => json as ProductsResponse[]))?.map(c => ({
            ...c,
            _category: 'combo'
        }));

      setProducts([...(fetchedProducts ?? []), ...(fetchedCombos ?? [])]);
    } catch (error) {
      showSnackbar("No se pudieron cargar los productos", "error", "Por favor, intente nuevamente más tarde.");
    }
  };

  useEffect(() => {
    fetchData(debouncedSearch || undefined);
  }, [debouncedSearch]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <Stack
      marginTop={{ xs: "0.5rem", sm: "1rem" }}
      marginX={{ xs: "0.5rem", sm: "1rem" }}
      width="100%"
      height="100%"
      gap={{ xs: "1rem", sm: "1.5rem" }}
      sx={{ overflowY: "auto", overflowX: "hidden" }}
    >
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
      <Stack
        display="flex"
        flexDirection="row"
        gap="1rem"
        alignItems="center"
        flexWrap="wrap"
        sx={{
          width: { xs: "85%", sm: "97%" },
          flexWrap: { xs: "nowrap", sm: "nowrap" },
          paddingRight: { xs: "1rem", sm: "0" },
          paddingX: { xs: "2.5rem", sm: "0" },
        }}
      >
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <SearchBar onSearch={handleSearch} />
        </Box>
        <CartButton onClick={() => setCartOpen(true)} />
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      </Stack>
      <Grid
        container
        spacing={{ xs: 1.5, sm: 2, md: 3 }}
        sx={{
          paddingRight: { xs: 0, sm: "0.5rem" },
          paddingBottom: { xs: "1rem", sm: "2rem" },
        }}
      >
        <Box sx={{ width: "97%", flexShrink: 0, marginBottom: "1rem" }}>
          <PromoCarousel promotions={[]} />
        </Box>
        {products?.map((product) => (
          <Grid item key={product.id} xs={12} sm={6} md={4} lg={3} {...({} as any)}>
            <ProductCard
              id={product.id}
              name={product.name}
              price={String(product.price)}
              photo={product.photo}
              type={product.type}
              setOpenModal={() => {
                setSelectedProduct(product);
                setOpenProductModal(true);
              }}
            />
          </Grid>
        ))}
      </Grid>

      {selectedProduct && (
        <ProductModal
          open={openProductModal}
          setOpenModal={setOpenProductModal}
          id={selectedProduct.id}
          name={selectedProduct.name}
          price={String(selectedProduct.price)}
          photo={selectedProduct.photo}
          description={selectedProduct.description}
          setSelectedProduct={setSelectedProduct}
          type={selectedProduct.type}
          productType={selectedProduct._category}
        />
      )}
    </Stack>
  );
};

export default MenuModule;

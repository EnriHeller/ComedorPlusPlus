import { Box, Stack } from "@mui/material";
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

      const fetchedProducts = (await handleResponse(productsRes, (json) => json as ProductsResponse[]))?.map((p) => ({
        ...p,
        _category: "product",
      }));

      const fetchedCombos = (await handleResponse(combosRes, (json) => json as ProductsResponse[]))?.map((c) => ({
        ...c,
        _category: "combo",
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
      marginTop={{ xs: "0.25rem", sm: "0.5rem" }} // Reducido el margin top
      width="100%"
      height="100%"
      gap={{ xs: "0.5rem", sm: "1rem" }} // Reducido el gap
      sx={{
        overflowY: "auto",
        overflowX: "hidden",
        display: "flex",
        alignItems: "flex-start", // Cambiado de center a flex-start
        justifyContent: "flex-start", // Cambiado de center a flex-start
      }}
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

      {/* Contenedor centrado para todo el contenido */}
      <Box
        sx={{
          width: "80vw", // Cambiado a 80vw como pediste
          margin: "0 auto", // Centrado horizontal
          padding: { xs: "0.5rem", sm: "1rem" }, // Reducido el padding
          display: "flex",
          flexDirection: "column",
          gap: { xs: "0.5rem", sm: "1rem" }, // Reducido el gap
        }}
      >
        <Stack
          display="flex"
          flexDirection="row"
          gap="1rem"
          alignItems="center"
          flexWrap="wrap"
          sx={{
            width: "100%",
            flexWrap: { xs: "nowrap", sm: "nowrap" },
          }}
        >
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <SearchBar onSearch={handleSearch} />
          </Box>
          <CartButton onClick={() => setCartOpen(true)} />
          <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
        </Stack>

        {/* Carrusel */}
        <Box sx={{ width: "100%", marginBottom: "0.5rem" }}>
          <PromoCarousel promotions={[]} />
        </Box>

        {/* Grid de productos usando CSS Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
              lg: "repeat(4, 1fr)",
              xl: "repeat(5, 1fr)", // Agregué una columna más para pantallas muy grandes
            },
            gap: { xs: 1, sm: 1.5, md: 2 }, // Reducido el gap
            width: "100%",
            paddingBottom: { xs: "0.5rem", sm: "1rem" }, // Reducido el padding bottom
          }}
        >
          {products?.map((product) => (
            <Box key={product.id}>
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
            </Box>
          ))}
        </Box>
      </Box>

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

import { Box, Stack } from "@mui/material";
import { useEffect, useMemo, useState } from "react";

import PromoCarousel from "@/components/Carousel/PromoCarousel.tsx";
import CustomIconButton from "@/components/CustomIconButton/CustomIconButton.tsx";
import { CartDrawer } from "@/components/Drawers/CartDrawer.tsx";
import FilterDrawer from "@/components/Drawers/FilterDrawer.tsx";
import SortDrawer from "@/components/Drawers/SortDrawer.tsx";
import LoadingOverlay from "@/components/LoadingSpinner/LoadingOverlay";
import { CartButton } from "@/components/ProductCard/CartButton.tsx";
import ProductCard from "@/components/ProductCard/ProductCard.tsx";
import SearchBar from "@/components/SearchBar/SearchBar.tsx";
import CustomSnackbar from "@/components/SnackbarConfigs/SnackbarConfigs.tsx";
import { cartService } from "@/services/CartService.ts";
import { itemsService } from "@/services/ItemsService.ts";
import { promotionService } from "@/services/PromotionsService.ts";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext.tsx";
import { tagsService } from "@/services/tagsService.ts";
import { addItem } from "@/utils/helpers/cartHelpers.ts";
import { fetchDataWithSnackbar } from "@/utils/helpers/fetchData.ts";
import { useUserId } from "@/utils/helpers/getRole.ts";
import { useSnackbar } from "@/utils/helpers/snackbarHelper.ts";
import { useDebounce } from "@/utils/helpers/useDeboucedSearch.ts";
import type { CartRes, ProductsResponse, PromotionRes, TagResponse } from "@/utils/interfaces/services";

import ModalConfigs from "../CustomModal/ModalConfigs";
import { ProductModal } from "../ProductModal/ProductModal";

const MenuModule = () => {
  const userId = useUserId();
  const [products, setProducts] = useState<ProductsResponse[] | undefined>(undefined);
  const [categories, setCategories] = useState<TagResponse[] | undefined>(undefined);
  const [cartOpen, setCartOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState<string | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery, 500);
  const getToken = useAccessTokenGetter();
  const [openProductModal, setOpenProductModal] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const { Modals } = ModalConfigs();
  const handleResponse = useHandleResponse();
  const { snackBarProps, showSnackbar, closeSnackbar } = useSnackbar();
  const [promos, setPromos] = useState<PromotionRes[] | undefined>(undefined);
  const [cart, setCart] = useState<CartRes | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  const addProduct = async (quantity: number, productId: string) => {
    await addItem(
      cartService.addProduct.bind(cartService),
      "productId",
      productId,
      quantity,
      "No se pudo agregar el producto al carrito",
      getToken,
      showSnackbar,
      cart?.id || "",
    );
    await fetchCart();
  };

  const addCombo = async (quantity: number, comboId: string) => {
    await addItem(
      cartService.addCombo.bind(cartService),
      "comboId",
      comboId,
      quantity,
      "No se pudo agregar el combo al carrito",
      getToken,
      showSnackbar,
      cart?.id || "",
    );
    await fetchCart();
  };

  const fetchPromos = async () =>
    fetchDataWithSnackbar<PromotionRes>(
      getToken,
      handleResponse,
      (token) => promotionService.getPromotions(token),
      setPromos,
      showSnackbar,
      "No se pudieron obtener las promociones",
    );

  const fetchTags = async () =>
    fetchDataWithSnackbar<TagResponse>(
      getToken,
      handleResponse,
      (token) => tagsService.getTags(token),
      setCategories,
      showSnackbar,
      "No se pudieron obtener las categorías",
    );

  const fetchData = async () => {
    try {
      setProducts([]);
      const params = new URLSearchParams();

      if (debouncedSearch) params.append("name", debouncedSearch);
      if (sort) params.append("sort", sort);

      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, String(value));
      });

      const query = params.toString() ? `?${params.toString()}` : "";

      const token = await getToken();
      const items = await itemsService.getItems(token, query);
      const data = await handleResponse(items, (json) => json as ProductsResponse[]);
      setProducts(data);
    } catch (error) {
      showSnackbar("No se pudieron cargar los productos", "error", "Por favor, intente nuevamente más tarde.");
    }
  };

  const fetchCart = async () => {
    if (!userId) return;
    try {
      const token = await getToken();
      const res = await cartService.getOrCreateCart(token, String(userId));
      const data = await handleResponse(res, (json) => json as CartRes[]);
      setCart(data[0]);
    } catch (error) {
      showSnackbar("No se pudo cargar tu carrito", "error", "Por favor, intente nuevamente más tarde.");
    }
  };

  const activePromos = useMemo(() => promos?.filter((promo) => !promo.isExpired) ?? [], [promos]);

  useEffect(() => {
    if (!userId) return;
    fetchCart();
  }, [userId]);

  useEffect(() => {
    const loadInitialData = async () => {
      setLoading(true);
      await Promise.all([fetchTags(), fetchPromos(), fetchData()]);
      setLoading(false);
    };

    loadInitialData();
  }, [debouncedSearch, filters, sort]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <>
      <Stack
        marginTop={{ xs: "0.25rem", sm: "0.5rem" }}
        width="100%"
        height="100%"
        gap={{ xs: "0.5rem", sm: "1rem" }}
        sx={{
          overflowY: "auto",
          overflowX: "hidden",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "flex-start",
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

        <Box
          sx={{
            width: "80vw",
            margin: "0 auto",
            padding: { xs: "0.5rem", sm: "1rem" },
            display: "flex",
            flexDirection: "column",
            gap: { xs: "0.5rem", sm: "1rem" },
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
            <Box display="flex" flexDirection="row" width="100%" gap="0.5rem">
              <SearchBar onSearch={handleSearch} />
              <CustomIconButton
                iconName={"Filter"}
                iconColor={"var(--color-cream)"}
                styles={{
                  width: 44,
                  height: 44,
                }}
                onClick={() => {
                  setFilterOpen(!filterOpen);
                }}
              />
              <CustomIconButton
                iconName={"Sort"}
                iconColor={"var(--color-cream)"}
                styles={{
                  width: 44,
                  height: 44,
                }}
                onClick={() => {
                  setSortOpen(!sortOpen);
                }}
              />
            </Box>
            <CartButton
              totalItems={
                (cart?.products?.reduce((sum: number, p) => sum + p.quantity, 0) || 0) +
                (cart?.combos?.reduce((sum: number, c) => sum + c.quantity, 0) || 0)
              }
              onClick={() => setCartOpen(!cartOpen)}
            />
            <CartDrawer
              cart={cart}
              fetchCart={fetchCart}
              open={cartOpen}
              onClose={() => setCartOpen(!cartOpen)}
              getToken={getToken}
              showSnackbar={showSnackbar}
            />
          </Stack>

          {activePromos.length > 0 && (
            <Box sx={{ width: "100%", marginBottom: "0.5rem" }}>
              <PromoCarousel promos={activePromos} />
            </Box>
          )}

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
                lg: "repeat(4, 1fr)",
                xl: "repeat(5, 1fr)",
              },
              gap: { xs: 1, sm: 1.5, md: 2 },
              width: "100%",
              paddingBottom: { xs: "0.5rem", sm: "1rem" },
              justifyItems: "center",
            }}
          >
            {products?.map((product) => (
              <Box key={product.id}>
                <ProductCard
                  id={product.id}
                  name={product.name}
                  price={String(product.price)}
                  photo={product.photo}
                  promotions={product.promotions}
                  type={product.type}
                  itemType={product.itemType}
                  setOpenModal={() => {
                    setSelectedProduct(product);
                    setOpenProductModal(true);
                  }}
                  addProductToCart={addProduct}
                  addComboToCart={addCombo}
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
            promotions={selectedProduct.promotions}
            productType={selectedProduct.itemType}
          />
        )}
      </Stack>
      <LoadingOverlay open={loading} message="Cargando menú..." />
      <FilterDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(!filterOpen)}
        onApply={(filters) => {
          setFilters(filters);
        }}
        categories={categories || []}
      />

      <SortDrawer
        open={sortOpen}
        onClose={() => setSortOpen(!sortOpen)}
        onSortChange={(sort) => {
          setSort(sort);
        }}
      />
    </>
  );
};

export default MenuModule;

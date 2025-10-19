import { Grid, Stack } from "@mui/material";
import { useState } from "react";

import PromoCarousel from "@/components/Carousel/PromoCarousel.tsx";
// import {productsService} from "@/services/ProductService.ts";
// import {ProductsResponse} from "@/utils/interfaces/services.ts";
// import {useEffect, useState} from "react";
// import {useAccessTokenGetter} from "@/services/TokenContext.tsx";
import ProductCard from "@/components/ProductCard/ProductCard.tsx";
import SearchBar from "@/components/SearchBar/SearchBar.tsx";

import ModalConfigs from "../CustomModal/ModalConfigs";
import { ProductModal } from "../ProductModal/ProductModal";

const MenuModule = () => {
  // const [products, setProducts] = useState<ProductsResponse[] | undefined>(undefined);
  // const getToken = useAccessTokenGetter();
  //
  // const fetchData = async () => {
  //     try {
  //         const token = await getToken();
  //         const response = await productsService.getProducts(token);
  //         setProducts(response);
  //     } catch (error) {
  //         console.error("Error fetching products:", error);
  //     }
  // };
  //
  // useEffect(() => {
  //     fetchData();
  // }, []);
  const [openProductModal, setOpenProductModal] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const { Modals } = ModalConfigs();

  // mock
  const products = [
    {
      id: "7",
      name: "Pancho",
      description: "Salchicha y pan",
    },
    {
      id: "3",
      name: "Alfajor",
      description: "alfajor relleno con dulce de leche cubierto con baño de repostería.",
    },
    {
      id: "4",
      name: "Tostado",
      description: "De JYQ",
    },
    {
      id: "7",
      name: "Pancho",
      description: "Salchicha y pan",
    },
    {
      id: "3",
      name: "Alfajor",
      description: "De chocolate",
    },
    {
      id: "4",
      name: "Tostado",
      description: "De JYQ",
    },
  ];

  return (
    <Stack marginTop="1rem" marginX="1rem" width="100%" gap="1.5rem">
      <Modals />
      <SearchBar />
      <PromoCarousel />

      <Grid
        container
        spacing={2}
        marginTop="1rem"
        sx={{
          maxHeight: "65vh", 
          overflowY: "auto", 
          paddingRight: "0.5rem",
        }}
      >
        {products.map((product) => (
          <Grid item key={product.id} xs={12} sm={6} md={4} lg={3}  {...({} as any)}>
            <ProductCard
              id={product.id}
              name={product.name}
              price="1200"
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
          price="1200"
          description={selectedProduct.description}
          setSelectedProduct={setSelectedProduct}
        />
      )}
    </Stack>
  );
};

export default MenuModule;

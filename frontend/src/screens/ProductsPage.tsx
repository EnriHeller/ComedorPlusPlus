import { Stack } from "@mui/material";
import { ColumnDef } from "@tanstack/react-table";
import { useEffect, useState } from "react";

import { ActionsCell } from "@/components/ActionsCell.tsx";
import AsideBar from "@/components/AsideBar/AsideBar.tsx";
import ModalConfigs from "@/components/CustomModal/ModalConfigs.tsx";
import { CreateProductModal } from "@/components/ProductModal/CreateProductModal.tsx";
import { GestorModule } from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import { productsService } from "@/services/ProductService.ts";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext.tsx";
import { Product } from "@/utils/interfaces/components/productCard.ts";
import { ProductsResponse } from "@/utils/interfaces/services";

export const ProductsPage = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product>();
  const [data, setData] = useState<ProductsResponse[]>([]);
  const getToken = useAccessTokenGetter();
  const handleResponse = useHandleResponse();
  const fetchData = async () => {
    try {
      const token = await getToken();
      const response = await productsService.getProducts(token);

      const products = await handleResponse(response, (json) => json as ProductsResponse[]);
      setData(products);
    } catch (err) {
      // console.error("Error al cargar productos:", err);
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
      //
    }
  };

  const columns: ColumnDef<any>[] = [
    { accessorKey: "id", header: "ID" },
    { accessorKey: "name", header: "Nombre" },
    { accessorKey: "price", header: "Precio" },
    { accessorKey: "stock", header: "Stock" },
    { accessorKey: "description", header: "Descripción" },
    {
      accessorKey: "actions",
      header: "Acciones",
      cell: ({ row }) => (
        <ActionsCell
          row={row}
          handleDelete={handleDelete}
          setSelectedProduct={setSelectedProduct}
          setOpenModal={setOpenModal}
        />
      ),
    },
  ];

  const [openModal, setOpenModal] = useState<boolean>(false);
  const { Modals } = ModalConfigs();

  return (
    <Stack flexDirection="row" height="100%">
      <Modals />
      <AsideBar />
      <GestorModule data={data} columns={columns} name={"productos"} setOpenModal={setOpenModal} />
      <CreateProductModal open={openModal} setOpenModal={setOpenModal} id={selectedProduct?.id || undefined} type={"product"}/>
    </Stack>
  );
};

import { Stack } from "@mui/material";
import { ColumnDef } from "@tanstack/react-table";
import { useEffect, useState } from "react";

import { ActionsCell } from "@/components/ActionsCell/ActionsCell.tsx";
import AsideBar from "@/components/AsideBar/AsideBar.tsx";
import ModalConfigs from "@/components/CustomModal/ModalConfigs.tsx";
import { CreateProductModal } from "@/components/ProductModal/CreateProductModal.tsx";
import { GestorModule } from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import { productsService } from "@/services/ProductService.ts";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext.tsx";
import { Product } from "@/utils/interfaces/components/productCard.ts";
import { ProductsResponse } from "@/utils/interfaces/services";
import {EditProductModal} from "@/components/ProductModal/EditProductModal.tsx";
import {shortName} from "@/utils/helpers/shortName.ts";

export const ProductsPage = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product>();
  const [data, setData] = useState<ProductsResponse[]>([]);
  const getToken = useAccessTokenGetter();
  const handleResponse = useHandleResponse();
  const [openCModal, setOpenCModal] = useState<boolean>(false);
  const [openEModal, setOpenEModal] = useState<boolean>(false);

  const { Modals } = ModalConfigs();

  const fetchData = async () => {
    try {
      const token = await getToken();
      const response = await productsService.getProducts(token);

      const products = await handleResponse(response, (json) => json as ProductsResponse[]);
      setData(products);
    } catch (err) {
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
    {   accessorKey: "name",
        header: "Nombre",
        cell: ({ row }) => (
            <>{shortName(row.original.name, 11)}</>
        ),
    },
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
          setOpenEModal={setOpenEModal}
          openEModal={openEModal}
        />
      ),
    },
  ];

  return (
    <Stack flexDirection="row" height="100%">
      <Modals />
      <AsideBar />
        <GestorModule data={data} columns={columns} name='productos' setOpenCreateModal={setOpenCModal} openCreateModal={openCModal}/>
        <CreateProductModal open={openCModal} setOpenModal={setOpenCModal} type={"product"} onSuccess={fetchData} />
        <EditProductModal
            id={selectedProduct?.id}
            open={openEModal}
            setOpenModal={setOpenEModal}
            type={"product"}
            onSuccess={fetchData}
        />
    </Stack>
  );
};

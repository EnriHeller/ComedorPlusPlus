import { Dialog, DialogContent, Stack } from "@mui/material";
import { FC, useState } from "react";

import { CloseButton, FieldsInput, FinalButton, ModalTitle, TypeSelector } from "@/components/CustomModal/Utils.tsx";
import { UploadImage } from "@/components/CustomModal/uploadImage.tsx";
import { IngredientsSelector } from "@/components/IngredientSelector/IngredientSelector.tsx";
import { combosService } from "@/services/CombosService.ts";
import { ingredientsService } from "@/services/IngredientService.ts";
import { productsService } from "@/services/ProductService.ts";
import { useAccessTokenGetter } from "@/services/TokenContext.tsx";
import { toBase64 } from "@/utils/helpers/toBase64.ts";
import { CustomModalProps } from "@/utils/interfaces/components/ModalProps.ts";
import {ProductsSelector} from "@/components/ProductsSelector/ProductsSelector.tsx";
import {SelectedIngredient, SelectedProduct} from "@/utils/interfaces/components/components.ts";

export const CreateProductModal: FC<CustomModalProps> = ({ setOpenModal, open, type, onSuccess, showSnackbar }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [productType, setProductType] = useState<"READY" | "PREPARED">("READY");
  const [selectedIngredients, setSelectedIngredients] = useState<SelectedIngredient[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<SelectedProduct[]>([]);
  const getToken = useAccessTokenGetter();
  const text = type === "product" ? "producto" : "combo";
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

    const fields = [
        { label: "Nombre", value: name, onChange: setName, multiline: false, required: true },
        { label: "Precio", value: price, onChange: setPrice, multiline: false, required: true },
        { label: "Descripción", value: description, onChange: setDescription, multiline: true, required: true },
        ...(type === 'product'
            ? [{ label: "Stock", value: stock, onChange: setStock, multiline: true, required: true }]
            : [])
    ];

  const handleClose = () => {
    setName("");
    setDescription("");
    setPrice("");
    setStock("");
    setProductType("READY");
    setImage(null);
    setPreview(null);
    setSelectedIngredients([]);
      setSelectedProducts([]);
    setOpenModal(!open);
  };

  const handleOnClick = async () => {
    try {
      const token = await getToken();
      const body: any = {};

      if (name) body.name = name;
      if (description) body.description = description;
      if (price) body.price = price;
      if (stock) body.stock = stock;
      if (productType) body.type = productType;
      if (image) {
        const base64 = await toBase64(image);
        body.photo = base64;
        body.photoUrl = image.name;
      }

      let res;
      if (type === "product") {
        res = await productsService.createProduct(token, body);
      } else {
        res = await combosService.createCombo(token, body);
      }

      if (!res.ok) {
        throw new Error("Error desconocido");
      }

      const data = await res.json();
      const newProductId = data.id;

      if (selectedIngredients && selectedIngredients.length > 0) {
        const formatted = selectedIngredients
          .filter((si) => si.ingredient && si.quantity)
          .map((si) => ({
            ingredientId: Number(si.ingredient!.id),
            quantity: Number(si.quantity),
          }));

        if (formatted.length > 0) {
          const response = await ingredientsService.addIngredientsTo(token, newProductId, formatted);
          if (!response.ok) {
            throw new Error("Error desconocido");
          }
        }
      }

        if (selectedProducts && selectedProducts.length > 0) {
            const formatted = selectedProducts
                .filter((si) => si.product && si.quantity)
                .map((si) => ({
                    productId: Number(si.product!.id),
                    quantity: Number(si.quantity),
                }));

            if (formatted.length > 0) {
                const response = await combosService.addProductsTo(token, newProductId, formatted);
                if (!response.ok) {
                    throw new Error("Error desconocido");
                }
            }
        }

      onSuccess?.();
      handleClose();
    } catch (err: any) {
      showSnackbar(
        `No se puedo crear el ${text}`,
        "error",
        "Por favor, verifique los datos e intente nuevamente más tarde.",
      );
      handleClose();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={() => handleClose()}
      sx={{
        "& .MuiDialog-paper": {
          width: { xs: "calc(100vw - 4rem)", sm: "25rem" },
          maxWidth: { xs: "calc(100vw - 4rem)", sm: "25rem" },
          margin: { xs: "1rem", sm: "2rem" },
          boxSizing: "border-box",
        },
      }}
    >
      <DialogContent
        sx={{
          padding: { xs: "0.75rem", sm: "1.5rem" },
          position: "relative",
          width: "100%",
          height: "auto",
          maxHeight: { xs: "calc(100vh - 4rem)", sm: "30rem" },
          display: "flex",
          flexDirection: "column",
          gap: 2,
          boxSizing: "border-box",
          overflowX: "hidden",
        }}
      >
        <CloseButton setOpenModal={setOpenModal} open={open} />
        <Stack
          gap={2}
          sx={{
            overflowY: "auto",
            overflowX: "hidden",
            paddingRight: { xs: "0.25rem", sm: "0.3rem" },
            width: "100%",
            boxSizing: "border-box",
            "& > *": {
              maxWidth: "100%",
              boxSizing: "border-box",
            },
          }}
        >
          <ModalTitle title={`Crear nuevo ${text}`} />
          <UploadImage setImage={setImage} setPreview={setPreview} preview={preview} />
          <FieldsInput fields={fields} />
          {type === "product" && <TypeSelector productType={productType} setProductType={setProductType} />}
          {productType === "PREPARED" && type === "product" && (
            <IngredientsSelector
              selectedIngredients={selectedIngredients}
              setSelectedIngredients={setSelectedIngredients}
            />
          )}
          {type === "combo" && (
                <ProductsSelector
                    selectedProducts={selectedProducts}
                    setSelectedProducts={setSelectedProducts}
                />
          )}

          <FinalButton handleOnClick={handleOnClick} text={`Crear ${text}`} />
        </Stack>
      </DialogContent>
    </Dialog>
  );
};

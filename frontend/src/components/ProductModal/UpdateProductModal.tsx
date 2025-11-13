import { Dialog, DialogContent, Stack } from "@mui/material";
import { FC, useState } from "react";

import { CloseButton, FieldsInput, FinalButton, ModalTitle, TypeSelector } from "@/components/CustomModal/Utils.tsx";
import { UploadImage } from "@/components/CustomModal/uploadImage.tsx";
import { IngredientsSelector } from "@/components/Selectors/IngredientSelector.tsx";
import { ProductsSelector } from "@/components/Selectors/ProductsSelector.tsx";
import { combosService } from "@/services/CombosService.ts";
import { ingredientsService } from "@/services/IngredientService.ts";
import { productsService } from "@/services/ProductService.ts";
import { useAccessTokenGetter } from "@/services/TokenContext.tsx";
import { dialogContentStyles, dialogStyles } from "@/styles/styles.ts";
import { ComponentType, ModalType } from "@/utils/constants/mappings.ts";
import { toBase64 } from "@/utils/helpers/toBase64.ts";
import { ProductModalProps } from "@/utils/interfaces/components/ModalProps.ts";
import { SelectedIngredient, SelectedProduct } from "@/utils/interfaces/components/components.ts";

export const UpdateProductModal: FC<ProductModalProps> = ({
  open,
  setOpenModal,
  mode,
  id,
  type,
  onSuccess,
  showSnackbar,
}) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [productType, setProductType] = useState<"READY" | "PREPARED">("READY");
  const [selectedIngredients, setSelectedIngredients] = useState<SelectedIngredient[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<SelectedProduct[]>([]);
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const getToken = useAccessTokenGetter();

  const text = type === ComponentType.PRODUCT ? "producto" : "combo";
  const isCreate = mode === ModalType.CREATE;

  const fields = [
    { label: "Nombre", value: name, onChange: setName, multiline: false, required: isCreate },
    { label: "Precio", value: price, onChange: setPrice, multiline: false, required: isCreate },
    { label: "Descripción", value: description, onChange: setDescription, multiline: true, required: isCreate },
    ...(type === ComponentType.PRODUCT
      ? [{ label: "Stock", value: stock, onChange: setStock, multiline: true, required: isCreate }]
      : []),
  ];

  const handleClose = () => {
    setName("");
    setDescription("");
    setPrice("");
    setStock("");
    setImage(null);
    setPreview(null);
    setProductType("READY");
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
      if (type === ComponentType.PRODUCT) {
        res = isCreate
          ? await productsService.createProduct(token, body)
          : await productsService.editProduct(token, id!, body);
      } else {
        res = isCreate ? await combosService.createCombo(token, body) : await combosService.editCombo(token, id!, body);
      }

      if (!res.ok) throw new Error("Error desconocido");

      if (isCreate) {
        const data = await res.json();
        const newId = data.id;

        if (selectedIngredients.length > 0) {
          const formatted = selectedIngredients.map((si) => ({
            ingredientId: Number(si.item!.id),
            quantity: Number(si.quantity),
          }));
          await ingredientsService.addIngredientsTo(token, newId, formatted);
        }

        if (selectedProducts.length > 0) {
          const formatted = selectedProducts.map((sp) => ({
            productId: Number(sp.item!.id),
            quantity: Number(sp.quantity),
          }));
          await combosService.addProductsTo(token, newId, formatted);
        }
      }

      onSuccess?.();
      handleClose();
    } catch {
      showSnackbar(
        isCreate ? `No se pudo crear el ${text}` : `No se pudo editar el ${text}`,
        "error",
        "Por favor, verifique los datos e intente nuevamente más tarde.",
      );
      handleClose();
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} sx={dialogStyles}>
      <DialogContent sx={dialogContentStyles}>
        <CloseButton setOpenModal={setOpenModal} open={open} />
        <Stack
          gap={2}
          sx={{
            overflowY: "auto",
            paddingRight: { xs: "0.25rem", sm: "0.3rem" },
            "& > *": { maxWidth: "100%" },
          }}
        >
          <ModalTitle title={`${isCreate ? "Crear nuevo" : "Editar"} ${text}`} />
          <UploadImage setImage={setImage} setPreview={setPreview} preview={preview} />
          <FieldsInput fields={fields} />

          {isCreate && type === ComponentType.PRODUCT && (
            <>
              <TypeSelector productType={productType} setProductType={setProductType} />
              {productType === "PREPARED" && (
                <IngredientsSelector
                  selectedIngredients={selectedIngredients}
                  setSelectedIngredients={setSelectedIngredients}
                />
              )}
            </>
          )}

          {isCreate && type === ComponentType.COMBO && (
            <ProductsSelector selectedProducts={selectedProducts} setSelectedProducts={setSelectedProducts} />
          )}

          <FinalButton handleOnClick={handleOnClick} text={isCreate ? `Crear ${text}` : "Guardar cambios"} />
        </Stack>
      </DialogContent>
    </Dialog>
  );
};

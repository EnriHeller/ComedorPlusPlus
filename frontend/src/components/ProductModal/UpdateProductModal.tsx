import { Dialog, DialogContent, Stack } from "@mui/material";
import {FC, useEffect, useState} from "react";

import {
    CloseButton,
    FieldsInput,
    FinalButton,
    ModalTitle,
} from "@/components/CustomModal/Utils.tsx";
import { UploadImage } from "@/components/CustomModal/uploadImage.tsx";
import {IngredientsSelector, ProductsSelector} from "@/components/Selectors/SelectorsWrappers.tsx";
import { combosService } from "@/services/CombosService.ts";
import { ingredientsService } from "@/services/IngredientService.ts";
import { productsService } from "@/services/ProductService.ts";
import {useAccessTokenGetter, useHandleResponse} from "@/services/TokenContext.tsx";
import { dialogContentStyles, dialogStyles } from "@/styles/styles.ts";
import { ComponentType, ModalType } from "@/utils/constants/mappings.ts";
import { toBase64 } from "@/utils/helpers/toBase64.ts";
import { ProductModalProps } from "@/utils/interfaces/components/ModalProps.ts";
import {SelectedIngredient, SelectedProduct} from "@/utils/interfaces/components/components.ts";
import {GeneralSelector} from "@/components/Selectors/GeneralSelector.tsx";
import {TagResponse} from "@/utils/interfaces/services.ts";
import {tagsService} from "@/services/tagsService.ts";
import {fetchDataWithSnackbar} from "@/utils/helpers/fetchData.ts";

export const UpdateProductModal: FC<ProductModalProps> = ({
  open,
  setOpenModal,
  mode,
  id,
  type,
  onSuccess,
  showSnackbar,
  initialProductType
}) => {
  const [name, setName] = useState("");
  const [categories, setCategories] = useState<TagResponse[] | undefined>(undefined);
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [productType, setProductType] = useState<string>(initialProductType ?? "READY");
  const [selectedIngredients, setSelectedIngredients] = useState<SelectedIngredient[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<SelectedProduct[]>([]);
  const [selectedTag, setSelectedTag] = useState<TagResponse | undefined>();
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const getToken = useAccessTokenGetter();
  const handleResponse = useHandleResponse();

  useEffect(() => {
      if (open && mode === ModalType.EDIT && initialProductType) {
          setProductType(initialProductType);
      }
  }, [open, mode, initialProductType]);

  useEffect(() => {
      if (productType === "PREPARED") {
          setStock("");
      }
  }, [productType]);



  const text = type === ComponentType.PRODUCT ? "producto" : "combo";
  const isCreate = mode === ModalType.CREATE;

  const fields = [
    { label: "Nombre", value: name, onChange: setName, multiline: false, required: isCreate },
    { label: "Precio", value: price, onChange: setPrice, multiline: false, required: isCreate },
    { label: "Descripción", value: description, onChange: setDescription, multiline: true, required: isCreate },
      ...(type === ComponentType.PRODUCT && productType === "READY"
          ? [{ label: "Stock", value: stock, onChange: setStock, multiline: false, required: isCreate }]
          : []),
  ];

    const fetchTags = async () =>
        fetchDataWithSnackbar<TagResponse>(
            getToken,
            handleResponse,
            (token) => tagsService.getTags(token),
            setCategories,
            showSnackbar,
            "No se pudieron obtener las categorías",
        );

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

        if (selectedTag && type === ComponentType.PRODUCT) {
            await productsService.addTag(token, newId, selectedTag.id);
        } else if (selectedTag && type === ComponentType.COMBO) {
            await combosService.addTag(token, newId, selectedTag.id)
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

    useEffect(() => {
        fetchTags();
    }, []);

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

          {isCreate && (
              <GeneralSelector
                  value={selectedTag?.id ?? ""}
                  onChange={(id: string) => {
                      const tag = categories?.find(c => c.id === id);
                      setSelectedTag(tag);
                  }}
                  options={categories?.map(c => ({
                      value: c.id,
                      label: c.name
                  })) || []}
                  label={"Categoría"}
                  withCreation={true}
                  onCreateOption={async (newName) => {
                      const token = await getToken();
                      await tagsService.createTag(token, newName);
                      fetchTags();
                  }}

              />
          )}

          {isCreate && type === ComponentType.PRODUCT && (
            <>
                <GeneralSelector
                    value={productType}
                    onChange={setProductType}
                    options={[
                        { value: "READY", label: "Listo" },
                        { value: "PREPARED", label: "Elaborado" }
                    ]}
                />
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

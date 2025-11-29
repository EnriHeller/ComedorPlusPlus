import { Dialog, DialogContent, Stack } from "@mui/material";
import { FC, useEffect, useState } from "react";

import { CloseButton, FieldsInput, FinalButton, ModalTitle } from "@/components/CustomModal/Utils.tsx";
import { UploadImage } from "@/components/CustomModal/uploadImage.tsx";
import { GeneralSelector } from "@/components/Selectors/GeneralSelector.tsx";
import { IngredientsSelector, ProductsSelector } from "@/components/Selectors/SelectorsWrappers.tsx";
import { combosService } from "@/services/CombosService.ts";
import { ingredientsService } from "@/services/IngredientService.ts";
import { productsService } from "@/services/ProductService.ts";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext.tsx";
import { tagsService } from "@/services/tagsService.ts";
import { dialogContentStyles, dialogStyles } from "@/styles/styles.ts";
import { ComponentType, ModalType } from "@/utils/constants/mappings.ts";
import { fetchDataWithSnackbar } from "@/utils/helpers/fetchData.ts";
import { FormField } from "@/utils/helpers/formValidation.ts";
import { useFormValidation } from "@/utils/hooks/useFormValidation.ts";
import { ProductModalProps } from "@/utils/interfaces/components/ModalProps.ts";
import { SelectedIngredient, SelectedProduct } from "@/utils/interfaces/components/components.ts";
import type { TagResponse } from "@/utils/interfaces/services";

export const UpdateProductModal: FC<ProductModalProps> = ({
  open,
  setOpenModal,
  mode,
  id,
  type,
  onSuccess,
  showSnackbar,
  initialProductType,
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
  const [image, setImage] = useState<string | null>(null); // Cambiado a string (base64)
  const [preview, setPreview] = useState<string | null>(null);
  const [formTouched, setFormTouched] = useState(false);
  const getToken = useAccessTokenGetter();
  const handleResponse = useHandleResponse();
  const { fieldErrors, fieldHelperTexts, validateRequiredFields, clearFieldError, resetValidation } =
    useFormValidation();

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

  // Activate validation immediately when opening in CREATE mode
  useEffect(() => {
    if (open && isCreate) {
      setFormTouched(true);
      // Trigger initial validation to show red borders
      setTimeout(() => validateRequiredFields(fields), 0);
    }
  }, [open, isCreate]);

  const handleFieldChange = (setter: (value: string) => void, fieldName: string) => (value: string) => {
    setter(value);
    if (!formTouched && isCreate) {
      setFormTouched(true);
      validateRequiredFields(fields);
    } else if (fieldErrors[fieldName.toLowerCase()]) {
      clearFieldError(fieldName.toLowerCase());
    }
  };

  const fields: FormField[] = [
    {
      label: "Nombre",
      value: name,
      onChange: handleFieldChange(setName, "nombre"),
      multiline: false,
      required: isCreate,
      error: fieldErrors.nombre,
      helperText: fieldHelperTexts.nombre,
    },
    {
      label: "Precio",
      value: price,
      onChange: handleFieldChange(setPrice, "precio"),
      multiline: false,
      required: isCreate,
      error: fieldErrors.precio,
      helperText: fieldHelperTexts.precio,
    },
    {
      label: "Descripción",
      value: description,
      onChange: handleFieldChange(setDescription, "descripción"),
      multiline: true,
      required: isCreate,
      error: fieldErrors.descripción,
      helperText: fieldHelperTexts.descripción,
    },
    ...(type === ComponentType.PRODUCT && productType === "READY"
      ? [
          {
            label: "Stock",
            value: stock,
            onChange: handleFieldChange(setStock, "stock"),
            multiline: false,
            required: isCreate,
            error: fieldErrors.stock,
            helperText: fieldHelperTexts.stock,
          },
        ]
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
    setFormTouched(false);
    resetValidation();
    setOpenModal(!open);
  };

  const handleOnClick = async () => {
    if (isCreate) {
      const isValid = validateRequiredFields(fields);
      if (!isValid) {
        return;
      }
    }
    const numericPrice = Number(price);
    if (price && (isNaN(numericPrice) || numericPrice <= 0)) {
      fieldErrors.precio = true;
      fieldHelperTexts.precio = "El precio debe ser mayor a 0";
      showSnackbar("El precio debe ser mayor a 0", "error", "");
      return;
    }

    if (type === ComponentType.PRODUCT && productType === "READY") {
      const numericStock = Number(stock);
      if (stock && (isNaN(numericStock) || numericStock < 0)) {
        fieldErrors.stock = true;
        fieldHelperTexts.stock = "El stock debe ser mayor o igual a 0";
        showSnackbar("El stock debe ser mayor o igual a 0", "error", "");
        return;
      }
    }

    try {
      const token = await getToken();
      const body: any = {};
      if (name) body.name = name;
      if (description) body.description = description;
      if (price) body.price = price;
      if (stock) body.stock = stock;
      if (productType) body.type = productType;
      if (image) {
        // image ya es base64 comprimido
        body.photo = image;
        body.photoUrl = ""; // Puede ser vacío o un nombre por defecto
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
          await combosService.addTag(token, newId, selectedTag.id);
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
                const tag = categories?.find((c) => c.id === id);
                setSelectedTag(tag);
              }}
              options={
                categories?.map((c) => ({
                  value: c.id,
                  label: c.name,
                })) || []
              }
              label={"Categoría"}
              withCreation={true}
              onCreateOption={async (newName) => {
                try {
                  // Validar que no exista una categoría con el mismo nombre (ignorando mayúsculas)
                  const existingTag = categories?.find((c) => c.name.toLowerCase() === newName.toLowerCase());

                  if (existingTag) {
                    showSnackbar(
                      `La categoría "${newName}" ya existe`,
                      "error",
                      "Por favor, elija un nombre diferente",
                    );
                    return;
                  }

                  const token = await getToken();
                  const res = await tagsService.createTag(token, newName);
                  if (res.ok) {
                    const newTag = await res.json();
                    await fetchTags();
                    setSelectedTag(newTag);
                    showSnackbar(`Categoría "${newName}" creada exitosamente`, "success", "");
                  } else {
                    const errorData = await res.json().catch(() => ({}));
                    const errorText = await res.text().catch(() => "");
                    console.error("Error al crear tag:", errorData, errorText);

                    // Manejar error 409 (conflicto/duplicado) del backend
                    if (res.status === 409) {
                      showSnackbar(
                        `La categoría "${newName}" ya existe`,
                        "error",
                        "Por favor, elija un nombre diferente",
                      );
                    } else {
                      showSnackbar("No se pudo crear la categoría", "error", "Intente nuevamente");
                    }
                  }
                } catch (error) {
                  console.error("Error al crear tag:", error);
                  showSnackbar("Error al crear la categoría", "error", "Intente nuevamente");
                }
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
                  { value: "PREPARED", label: "Elaborado" },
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

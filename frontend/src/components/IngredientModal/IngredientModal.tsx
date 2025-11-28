import { Dialog, DialogContent, Stack } from "@mui/material";
import { FC, useEffect, useState } from "react";

import { CloseButton, FieldsInput, FinalButton, ModalTitle } from "@/components/CustomModal/Utils.tsx";
import { ingredientsService } from "@/services/IngredientService";
import { useAccessTokenGetter } from "@/services/TokenContext.tsx";
import { dialogContentStyles, dialogStyles } from "@/styles/styles.ts";
import { ModalType } from "@/utils/constants/mappings.ts";
import { FormField } from "@/utils/helpers/formValidation.ts";
import { useFormValidation } from "@/utils/hooks/useFormValidation.ts";
import { IngredientModalProps } from "@/utils/interfaces/components/components.ts";

export const IngredientModal: FC<IngredientModalProps> = ({
  open,
  setOpenModal,
  mode,
  id,
  onSuccess,
  showSnackbar,
}) => {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [formTouched, setFormTouched] = useState(false);
  const getToken = useAccessTokenGetter();
  const { fieldErrors, fieldHelperTexts, validateRequiredFields, clearFieldError, resetValidation } =
    useFormValidation();

  const isCreate = mode === ModalType.CREATE;

  const handleFieldChange = (setter: (value: string) => void, fieldName: string) => (value: string) => {
    setter(value);
    if (!formTouched && isCreate) {
      setFormTouched(true);
      validateRequiredFields(fields);
    } else if (fieldErrors[fieldName.toLowerCase()]) {
      clearFieldError(fieldName.toLowerCase());
    }
  };

  const handleClose = () => {
    setName("");
    setQuantity("");
    setFormTouched(false);
    resetValidation();
    setOpenModal(!open);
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
      label: "Cantidad",
      value: quantity,
      onChange: handleFieldChange(setQuantity, "cantidad"),
      multiline: false,
      required: isCreate,
      error: fieldErrors.cantidad,
      helperText: fieldHelperTexts.cantidad,
    },
  ];

  useEffect(() => {
    if (open && isCreate) {
      setFormTouched(true);
      setTimeout(() => validateRequiredFields(fields), 0);
    }
  }, [open, isCreate]);

  const handleOnClick = async () => {
    if (isCreate) {
      const isValid = validateRequiredFields(fields);
      if (!isValid) {
        return;
      }
    }
    const qty = Number(quantity);
    if (isNaN(qty) || qty < 0) {
      fieldErrors.cantidad = true;
      fieldHelperTexts.cantidad = "La cantidad debe ser mayor o igual a 0";
      showSnackbar("La cantidad debe ser mayor o igual a 0", "error", "");
      return;
    }
    try {
      const token = await getToken();
      const body: any = {};
      if (name) body.name = name;
      if (quantity) body.quantity = quantity;

      const res =
        mode === ModalType.CREATE
          ? await ingredientsService.createIngredient(token, body)
          : id
            ? await ingredientsService.editIngredient(token, id, body)
            : null;

      if (!res?.ok) throw new Error("Error desconocido");

      onSuccess?.();
      handleClose();
    } catch {
      showSnackbar(
        mode === ModalType.CREATE ? "No se pudo crear el ingrediente" : "No se pudo editar el ingrediente",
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
          <ModalTitle title={mode == ModalType.CREATE ? "Crear nuevo ingrediente" : "Editar ingrediente"} />
          <FieldsInput fields={fields} />
          <FinalButton
            handleOnClick={handleOnClick}
            text={mode == ModalType.CREATE ? "Crear ingrediente" : "Guardar cambios"}
          />
        </Stack>
      </DialogContent>
    </Dialog>
  );
};

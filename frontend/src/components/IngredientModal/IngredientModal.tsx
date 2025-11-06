import { Dialog, DialogContent, Stack } from "@mui/material";
import { FC, useState } from "react";

import { CloseButton, FieldsInput, FinalButton, ModalTitle } from "@/components/CustomModal/Utils.tsx";
import { getFields } from "@/components/IngredientModal/utils.tsx";
import { ingredientsService } from "@/services/IngredientService";
import { useAccessTokenGetter } from "@/services/TokenContext.tsx";
import { dialogContentStyles, dialogStyles } from "@/styles/styles.ts";
import { ModalType } from "@/utils/constants/mappings.ts";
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
  const getToken = useAccessTokenGetter();

  const handleClose = () => {
    setName("");
    setQuantity("");
    setOpenModal(!open);
  };

  const fields = getFields({
    required: mode === ModalType.CREATE,
    name,
    setName,
    quantity,
    setQuantity,
  });

  const handleOnClick = async () => {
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

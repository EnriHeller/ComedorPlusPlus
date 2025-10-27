import { Dialog, DialogContent, Stack } from "@mui/material";
import { FC, useState } from "react";

import { CloseButton, FieldsInput, FinalButton, ModalTitle } from "@/components/CustomModal/Utils.tsx";
import { ingredientsService } from "@/services/IngredientService";
import { useAccessTokenGetter } from "@/services/TokenContext.tsx";
import { EditProductModalProps } from "@/utils/interfaces/components/ModalProps.ts";

export const EditIngredientModal: FC<EditProductModalProps> = ({ setOpenModal, open, id, onSuccess, showSnackbar }) => {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const getToken = useAccessTokenGetter();

  const handleClose = () => {
    setName("");
    setQuantity("");
    setOpenModal(!open);
  };

  const fields = [
    { label: "Nombre", value: name, onChange: setName, multiline: false, required: false },
    { label: "Cantidad", value: quantity, onChange: setQuantity, multiline: false, required: false },
  ];

  const handleOnClick = async () => {
    if (!id) {
      return;
    }
    try {
      const token = await getToken();
      const body: any = {};

      if (name) body.name = name;
      if (quantity) body.quantity = quantity;

      const res = await ingredientsService.editIngredient(token, id, body);
      if (!res.ok) {
        throw new Error("Error desconocido");
      }
      onSuccess?.();
      handleClose();
    } catch (e) {
      showSnackbar(
        "No se pudo editar el ingrediente",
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
          <ModalTitle title={`Editar ingrediente`} />

          <FieldsInput fields={fields} />

          <FinalButton handleOnClick={handleOnClick} text={"Guardar cambios"} />
        </Stack>
      </DialogContent>
    </Dialog>
  );
};

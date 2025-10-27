import { Box, Dialog, DialogContent, Stack } from "@mui/material";
import { FC, useState } from "react";

import { CloseButton, FinalButton, ModalTitle } from "@/components/CustomModal/Utils.tsx";
import { UploadImage } from "@/components/CustomModal/uploadImage.tsx";
import { CustomTextField } from "@/components/CustomTextField/CustomTextField.tsx";
import { combosService } from "@/services/CombosService.ts";
import { productsService } from "@/services/ProductService.ts";
import { useAccessTokenGetter } from "@/services/TokenContext.tsx";
import { toBase64 } from "@/utils/helpers/toBase64.ts";
import { EditProductModalProps } from "@/utils/interfaces/components/ModalProps.ts";

export const EditProductModal: FC<EditProductModalProps> = ({
  setOpenModal,
  open,
  id,
  type,
  onSuccess,
  showSnackbar,
}) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const getToken = useAccessTokenGetter();
  const text = type === "product" ? "producto" : "combo";
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const fields = [
    { label: "Nombre", value: name, onChange: setName, multiline: false },
    { label: "Precio", value: price, onChange: setPrice, multiline: false },
    { label: "Descripción", value: description, onChange: setDescription, multiline: true },
  ];

  const handleClose = () => {
    setName("");
    setDescription("");
    setPrice("");
    setImage(null);
    setPreview(null);
    setOpenModal(!open);
  };
  const handleOnClick = async () => {
    if (!id) {
      return;
    }
    try {
      const token = await getToken();
      const body: any = {};

      if (name) body.name = name;
      if (description) body.description = description;
      if (price) body.price = price;
      if (image) {
        const base64 = await toBase64(image);
        body.image = base64;
        body.imageName = image.name;
      }

      let res;
      if (type === "product") {
        res = await productsService.editProduct(token, id, body);
      } else {
        res = await combosService.editCombo(token, id, body);
      }
      if (!res.ok) {
        throw new Error("Error desconocido");
      }
      onSuccess?.();
      handleClose();
    } catch (e) {
      showSnackbar(
        "No se pudo editar el combo",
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
          <ModalTitle title={`Editar ${text}`} />
          <UploadImage setImage={setImage} setPreview={setPreview} preview={preview} />
          {fields.map((field, index) => (
            <Box key={index} sx={{ width: "100%", boxSizing: "border-box" }}>
              <CustomTextField
                label={field.label}
                value={field.value}
                onChange={field.onChange}
                multiline={field.multiline}
                required={false}
              />
            </Box>
          ))}
          <FinalButton handleOnClick={handleOnClick} text={"Guardar Cambios"} />
        </Stack>
      </DialogContent>
    </Dialog>
  );
};

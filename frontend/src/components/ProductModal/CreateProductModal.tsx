import { Button, Dialog, DialogContent, Stack, Typography } from "@mui/material";
import { FC, useState } from "react";

import { CustomTextField } from "@/components/CustomTextField/CustomTextField.tsx";
import Icon from "@/components/Icon/Icon.tsx";
import { productsService } from "@/services/ProductService.ts";
import { useAccessTokenGetter } from "@/services/TokenContext.tsx";
import { CustomModalProps } from "@/utils/interfaces/components/ModalProps.ts";
import { combosService } from "@/services/CombosService.ts";
import {toBase64} from "@/utils/helpers/toBase64.ts";

export const CreateProductModal: FC<CustomModalProps> = ({ setOpenModal, open, type, onSuccess, showSnackbar }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const getToken = useAccessTokenGetter();
  const text = (type  === "product") ? "producto" : "combo";
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleClose = () => {
      setName("");
      setDescription("");
      setPrice("");
      setImage(null);
      setPreview(null);
      setOpenModal(!open);
  }
  const handleOnClick = async () => {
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
        res = await productsService.createProduct(token, body);
      } else {
        res = await combosService.createCombo(token, body);
      }

      if (!res.ok) {
          throw new Error("Error desconocido");
      }
      onSuccess?.();
      handleClose();
    } catch (err: any) {
        showSnackbar(
            'No se pudo crear el producto',
            'error',
            'Por favor, verifique los datos e intente nuevamente más tarde.'
        );
        handleClose();
    }
  };

  return (
    <Dialog
      open={open}
      onClose={() => handleClose()}
    >
      <DialogContent
        sx={{
          padding: "1.5rem",
          position: "relative",
          width: "25rem",
          maxWidth: "25rem",
          height: "auto",
          maxHeight: "30rem",
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Button
          sx={{ position: "absolute", top: "0.25rem", right: "0.25rem", minWidth: "2.5rem" }}
          onClick={() => setOpenModal(!open)}
        >
          <Icon customColor="var(--color-cream)" name="X" size={24} />
        </Button>
        <Stack gap={2} sx={{ overflowY: "auto", paddingRight: "0.3rem" }}>
          <Typography variant="h6" fontWeight={600} fontFamily={"var(--font-family)"}>
            {`Crear nuevo ${text}`}
          </Typography>
            <Stack gap={1}>
                <Typography variant="body1" fontWeight={500} fontFamily={'var(--font-family)'}>
                    Cargar Imagen
                </Typography>
                <Button
                    variant="outlined"
                    component="label"
                    sx={{
                        borderRadius: "1rem",
                        textTransform: "none",
                        fontFamily: "var(--font-family)",
                        borderColor: 'var(--color-secondary)',
                        color: 'var(--color-secondary)',
                        "&:hover": {
                            backgroundColor: "transparent",
                            boxShadow: "0 1px 15px rgba(36, 16, 35, 0.3)",
                        },
                    }}
                >
                    Seleccionar archivo
                    <input
                        hidden
                        accept="image/*"
                        type="file"
                        onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                                setImage(file);
                                setPreview(URL.createObjectURL(file));
                            }
                        }}
                    />
                </Button>

                {preview && (
                    <img
                        src={preview}
                        alt="Vista previa"
                        style={{
                            marginTop: "0.5rem",
                            maxWidth: "100%",
                            height: "auto",
                            borderRadius: "0.5rem",
                            border: "1px solid #ccc",
                        }}
                    />
                )}
            </Stack>
          <CustomTextField
            label={"Nombre"}
            value={name}
            onChange={setName}
            multiline={false}
            required={true}
          />{" "}
          <CustomTextField
            label={"Precio"}
            value={price}
            onChange={setPrice}
            multiline={false}
            required={true}
          />{" "}
          <CustomTextField
            label={"Descripción"}
            value={description}
            onChange={setDescription}
            multiline={true}
            required={true}
          />{" "}
          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{
              borderRadius: "5rem",
              padding: "0.75rem 2rem",
              textTransform: "none",
              fontWeight: 600,
              fontSize: "1rem",
              fontFamily: "var(--font-family)",
            }}
            onClick={handleOnClick}
          >
            {`Crear ${text}`}
          </Button>
        </Stack>
      </DialogContent>
    </Dialog>
  );
};

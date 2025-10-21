import { Button, Dialog, DialogContent, Stack, Typography } from "@mui/material";
import { FC, useState } from "react";

import { CustomTextField } from "@/components/CustomTextField/CustomTextField.tsx";
import Icon from "@/components/Icon/Icon.tsx";
import { productsService } from "@/services/ProductService.ts";
import { useAccessTokenGetter } from "@/services/TokenContext.tsx";
import { CustomModalProps } from "@/utils/interfaces/components/ModalProps.ts";
import { combosService } from "@/services/CombosService.ts";

export const CreateProductModal: FC<CustomModalProps> = ({ setOpenModal, open, id, type }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const getToken = useAccessTokenGetter();
  const text = (type  === "product") ? "producto" : "combo";

  const handleOnClick = async () => {
    try {
      const token = await getToken();
      const body: any = {};

      if (name) body.name = name;
      if (description) body.description = description;
      if (price) body.price = price;

      if (type === "product") {
        id ? await productsService.editProduct(token, id, body) : await productsService.createProduct(token, body);
      } else {
        id ? await combosService.editCombo(token, id, body) : await combosService.createCombo(token, body);
      }

      setName("");
      setDescription("");
      setPrice("");
      setOpenModal(false);
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={() => {
        setOpenModal(false);
      }}
    >
      {" "}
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
        {" "}
        {/* BOTÓN CERRAR */}{" "}
        <Button
          sx={{ position: "absolute", top: "0.25rem", right: "0.25rem", minWidth: "2.5rem" }}
          onClick={() => setOpenModal(false)}
        >
          {" "}
          <Icon customColor="var(--color-cream)" name="X" size={24} />{" "}
        </Button>{" "}
        {/* CONTENIDO SCROLLEABLE */}{" "}
        <Stack gap={2} sx={{ overflowY: "auto", paddingRight: "0.3rem" }}>
          {" "}
          <Typography variant="h6" fontWeight={600} fontFamily={"var(--font-family)"}>
            {" "}
            {id ? `Editar ${text}` : `Crear nuevo ${text}`}{" "}
          </Typography>{" "}
          <CustomTextField
            label={"Nombre"}
            value={name}
            onChange={setName}
            multiline={false}
            required={id ? false : true}
          />{" "}
          <CustomTextField
            label={"Precio"}
            value={price}
            onChange={setPrice}
            multiline={false}
            required={id ? false : true}
          />{" "}
          <CustomTextField
            label={"Descripción"}
            value={description}
            onChange={setDescription}
            multiline={true}
            required={id ? false : true}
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
            {" "}
            {id ? "Guardar cambios" : `Crear ${text}`}{" "}
          </Button>{" "}
        </Stack>{" "}
      </DialogContent>{" "}
    </Dialog>
  );
};

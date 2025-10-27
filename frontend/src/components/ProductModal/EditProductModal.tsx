import { Button, Dialog, DialogContent, Stack, Typography } from "@mui/material";
import { FC, useState } from "react";

import { CustomTextField } from "@/components/CustomTextField/CustomTextField.tsx";
import Icon from "@/components/Icon/Icon.tsx";
import { productsService } from "@/services/ProductService.ts";
import { useAccessTokenGetter } from "@/services/TokenContext.tsx";
import { combosService } from "@/services/CombosService.ts";
import {EditProductModalProps} from "@/utils/interfaces/components/ModalProps.ts";

export const EditProductModal: FC<EditProductModalProps> = ({ setOpenModal, open, id, type, onSuccess }) => {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const getToken = useAccessTokenGetter();
    const text = (type  === "product") ? "producto" : "combo";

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

            if (type === "product") {
                await productsService.editProduct(token, id, body)
            } else {
                await combosService.editCombo(token, id, body)
            }

            onSuccess?.();

            setName("");
            setDescription("");
            setPrice("");
            setOpenModal(!open);
        } catch (e) {
            //
        }
    };
    return (
        <Dialog
            open={open}
            onClose={() => {
                setOpenModal(!open);
            }}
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
                        {`Editar ${text}`}
                    </Typography>
                    <CustomTextField
                        label={"Nombre"}
                        value={name}
                        onChange={setName}
                        multiline={false}
                        required={false}
                    />
                    <CustomTextField
                        label={"Precio"}
                        value={price}
                        onChange={setPrice}
                        multiline={false}
                        required={false}
                    />
                    <CustomTextField
                        label={"Descripción"}
                        value={description}
                        onChange={setDescription}
                        multiline={true}
                        required={false}
                    />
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
                        {"Guardar cambios"}
                    </Button>
                </Stack>
            </DialogContent>
        </Dialog>
    );
};
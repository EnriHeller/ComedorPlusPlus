import { Box, Button, Dialog, DialogContent, Stack, Typography } from "@mui/material";
import { FC } from "react";

import { ProductModalProps } from "@/utils/interfaces/components/productCard";

import Icon from "../Icon/Icon";
import { images } from "@/utils/constants/products";

export const ProductModal: FC<ProductModalProps> = ({ id, name, price, setOpenModal, description, open, setSelectedProduct }) => {
  return (
    <Dialog open={open} onClose={() => {setOpenModal(false); setSelectedProduct(null)}}>
      <DialogContent
        sx={{
          padding: "1.5rem",
          position: "relative",
          width: "25rem",       
          maxWidth: "25rem",
          height: "28.125rem",      
          maxHeight: "28.125rem",
          display: "flex",
          flexDirection: "column",
          gap: 2
        }}
      >
        {/* BOTÓN CERRAR */}
        <Button
          sx={{ position: "absolute", top: "0.25rem", right: "0.25rem", minWidth: "2.5rem" }}
          onClick={() => setOpenModal(false)}
        >
          <Icon customColor="var(--color-cream)" name="X" size={24} />
        </Button>

        {/* IMAGEN */}
        <Box
          component="img"
          src={images[id]}
          sx={{
            width: "100%",
            height: "200px",
            borderRadius: 1,
            objectFit: "cover",
            flexShrink: 0,
            marginTop: "1.5rem"
          }}
        />

        {/* CONTENIDO SCROLLEABLE */}
        <Stack
          gap={2}
          sx={{
            overflowY: "auto",    
            paddingRight: "0.3rem",
          }}
        >
          <Typography variant="h6" fontWeight={600} fontFamily="var(--font-family)">
            {name}
          </Typography>

          <Typography variant="body1" color="var(--color-neutral)" fontFamily="var(--font-family)">
            ${price}
          </Typography>

          <Typography variant="body1" color="var(--color-neutral)" fontFamily="var(--font-family)">
            {description}
          </Typography>
        </Stack>

      </DialogContent>
    </Dialog>
  );
};
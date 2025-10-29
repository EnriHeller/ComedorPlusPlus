import { Box, Dialog, DialogContent, Stack, Typography } from "@mui/material";
import { FC } from "react";

import { ProductModalProps } from "@/utils/interfaces/components/productCard";

import { CloseButton } from "../CustomModal/Utils";

export const ProductModal: FC<ProductModalProps> = ({
  name,
  price,
  setOpenModal,
  description,
  photo,
  open,
  setSelectedProduct,
}) => {
    const imageUrl = photo?.startsWith('data:')
        ? photo
        : photo
            ? `data:image/jpeg;base64,${photo}`
            : undefined;
  return (
    <Dialog
      open={open}
      onClose={() => {
        setOpenModal(!open);
        setSelectedProduct(null);
      }}
      sx={{
        "& .MuiDialog-paper": {
          width: { xs: "calc(100vw - 4rem)", sm: "25rem" },
          maxWidth: { xs: "calc(100vw - 4rem)", sm: "25rem" },
          margin: { xs: "1rem", sm: "2rem" },
        },
      }}
    >
      <DialogContent
        sx={{
          padding: { xs: "1rem", sm: "1.5rem" },
          position: "relative",
          width: "100%",
          height: { xs: "auto", md: "28.125rem" },
          maxHeight: { xs: "calc(100vh - 4rem)", md: "28.125rem" },
          display: "flex",
          flexDirection: "column",
          gap: 2,
          boxSizing: "border-box",
          overflowX: "hidden",
        }}
      >
        <CloseButton setOpenModal={setOpenModal} open={open} />

        <Box
          component="img"
          src={imageUrl}
          sx={{
            width: "100%",
            height: { xs: "150px", sm: "180px", md: "200px" },
            borderRadius: 1,
            objectFit: "cover",
            flexShrink: 0,
            marginTop: { xs: "2.5rem", sm: "1.5rem" },
            boxSizing: "border-box",
          }}
        />

        <Stack
          gap={2}
          sx={{
            overflowY: "auto",
            overflowX: "hidden",
            paddingRight: { xs: "0.25rem", sm: "0.3rem" },
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          <Typography
            variant="h6"
            fontWeight={600}
            fontFamily="var(--font-family)"
            sx={{
              fontSize: { xs: "1.125rem", sm: "1.25rem" },
            }}
          >
            {name}
          </Typography>

          <Typography
            variant="body1"
            color="var(--color-neutral)"
            fontFamily="var(--font-family)"
            sx={{
              fontSize: { xs: "0.875rem", sm: "1rem" },
            }}
          >
            ${price}
          </Typography>

          <Typography
            variant="body1"
            color="var(--color-neutral)"
            fontFamily="var(--font-family)"
            sx={{
              fontSize: { xs: "0.875rem", sm: "1rem" },
            }}
          >
            {description}
          </Typography>
        </Stack>
      </DialogContent>
    </Dialog>
  );
};

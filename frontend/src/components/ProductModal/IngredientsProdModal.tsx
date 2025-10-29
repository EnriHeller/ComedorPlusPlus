import { Box, Dialog, DialogContent, Stack, Typography } from "@mui/material";
import { FC, useEffect, useState } from "react";

import { CloseButton, ModalTitle } from "@/components/CustomModal/Utils.tsx";
import { ingredientsService } from "@/services/IngredientService.ts";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext.tsx";
import { IngredientsProdModalProps } from "@/utils/interfaces/components/ModalProps.ts";
import { ProductIngredientResponse } from "@/utils/interfaces/components/ingredientCard.ts";

export const IngredientsProdModal: FC<IngredientsProdModalProps> = ({ setOpenModal, open, id, setSelectedProduct }) => {
  const [data, setData] = useState<ProductIngredientResponse[]>([]);
  const getToken = useAccessTokenGetter();
  const handleResponse = useHandleResponse();

  const handleClose = () => {
    setData([]);
    setSelectedProduct(undefined);
    setOpenModal(!open);
  };

  const fetchIngredients = async () => {
    if (id === undefined) {
      return;
    }
    try {
      const token = await getToken();
      const res = await ingredientsService.getIngredientsOf(token, id);
      const ingr = await handleResponse(res, (json) => json as ProductIngredientResponse[]);
      setData(ingr);
    } catch (err) {
      setData([]);
    }
  };

  useEffect(() => {
    if (open && id) {
      fetchIngredients();
    }
  }, [id, open]);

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
          <ModalTitle title={`Ver Ingredientes`} />
          {data.length > 0 ? (
            <Stack gap={1.5}>
              {data.map((ingredient: any) => (
                <Box
                  key={ingredient.ingredientId}
                  sx={{
                    display: "flex !important",
                    alignItems: "center !important",
                    justifyContent: "space-between !important",
                    padding: "12px 16px !important",
                    background: "rgba(156, 163, 175, 0.1) !important",
                    border: "1px solid #9ca3af !important",
                    borderRadius: "30px !important",
                    transition: "all 0.2s ease !important",
                    "&:hover": {
                      background: "rgba(156, 163, 175, 0.2) !important",
                      transform: "translateX(4px) !important",
                    },
                  }}
                >
                  <Box sx={{ display: "flex !important", alignItems: "center !important", gap: 2 }}>
                    <Typography
                      sx={{
                        fontSize: "12px !important",
                        fontWeight: 600,
                        color: "#9ca3af !important",
                        fontFamily: "var(--font-family) !important",
                        minWidth: "30px !important",
                      }}
                    >
                      ID: {ingredient.ingredientId}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "14px !important",
                        fontWeight: 500,
                        color: "#1f2937 !important",
                        fontFamily: "var(--font-family) !important",
                      }}
                    >
                      {ingredient.ingredientName}
                    </Typography>
                  </Box>
                  <Typography
                    sx={{
                      fontSize: "14px !important",
                      fontWeight: 600,
                      color: "#1f2937 !important",
                      fontFamily: "var(--font-family) !important",
                    }}
                  >
                    Cantidad: {ingredient.quantity}
                  </Typography>
                </Box>
              ))}
            </Stack>
          ) : (
            <Box
              sx={{
                textAlign: "center !important",
                padding: "2rem !important",
                color: "#9ca3af !important",
                fontStyle: "italic !important",
              }}
            >
              <Typography sx={{ fontFamily: "var(--font-family) !important" }}>
                No hay ingredientes para mostrar
              </Typography>
            </Box>
          )}
        </Stack>
      </DialogContent>
    </Dialog>
  );
};

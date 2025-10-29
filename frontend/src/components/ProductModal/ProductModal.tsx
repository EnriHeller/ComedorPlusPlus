import { Box, Dialog, DialogContent, Stack, Typography } from "@mui/material";
import { FC, useEffect, useState } from "react";

import { ingredientsService } from "@/services/IngredientService.ts";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext.tsx";
import { ProductIngredientResponse } from "@/utils/interfaces/components/ingredientCard.ts";
import { ProductModalProps } from "@/utils/interfaces/components/productCard";

import { CloseButton } from "../CustomModal/Utils";
import {combosService} from "@/services/CombosService.ts";
import {ComboProductsResponse} from "@/utils/interfaces/services.ts";

export const ProductModal: FC<ProductModalProps> = ({
  id,
  name,
  price,
  type,
  setOpenModal,
  description,
  photo,
  open,
  setSelectedProduct,
  productType,
}) => {
  const getToken = useAccessTokenGetter();
  const [ingredients, setIngredients] = useState<ProductIngredientResponse[] | undefined>(undefined);
  const [data, setData] = useState<ComboProductsResponse[]>([]);
  const handleResponse = useHandleResponse();

  const fetchIngredients = async () => {
    if (type === "READY") return;
    try {
      const token = await getToken();
      const res = await ingredientsService.getIngredientsOf(token, id);
      const ingr = await handleResponse(res, (json) => json as ProductIngredientResponse[]);
      setIngredients(ingr);
    } catch (err) {
      setIngredients([]);
    }
  };

    const fetchProducts = async () => {
        try {
            const token = await getToken();
            const res = await combosService.getProductsOf(token, id);
            const prod = await handleResponse(res, (json) => json as ComboProductsResponse[]);
            setData(prod);
        } catch (err) {
            setData([]);
        }
    };

  useEffect(() => {
    if (open && id && productType === 'product') {
      fetchIngredients();
    } else if (open && id && productType === 'combo') {
      fetchProducts();
    }
  }, [id, open]);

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
          src={photo}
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
            Descripción: {description}
          </Typography>

          {type === "PREPARED" && (
            <>
              <Typography variant="subtitle1" fontWeight={600}>
                Ingredientes:
              </Typography>
              <Stack direction="row" flexWrap="wrap" gap={0.5}>
                {ingredients?.map((i) => (
                  <Typography key={i.ingredientId} variant="body2" color="text.secondary">
                    {i.ingredientName}
                  </Typography>
                ))}
              </Stack>
            </>
          )}
            {productType === "combo" && (
                <>
                    <Typography variant="subtitle1" fontWeight={600}>
                        Productos:
                    </Typography>
                    <Stack direction="row" flexWrap="wrap" gap={0.5}>
                        {data?.map((i) => (
                            <Typography key={i.productId} variant="body2" color="text.secondary">
                                {i.productName}
                            </Typography>
                        ))}
                    </Stack>
                </>
            )}
        </Stack>
      </DialogContent>
    </Dialog>
  );
};

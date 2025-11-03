import { Autocomplete, Box, Stack, TextField, Typography } from "@mui/material";
import { FC, useEffect, useState } from "react";

import CustomIconButton from "@/components/CustomIconButton/CustomIconButton.tsx";
import Icon from "@/components/Icon/Icon.tsx";
import { ingredientsService } from "@/services/IngredientService.ts";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext.tsx";
import { IngredientsSelectorProps } from "@/utils/interfaces/components/components.ts";
import { IngredientsResponse } from "@/utils/interfaces/services.ts";

export const IngredientsSelector: FC<IngredientsSelectorProps> = ({ selectedIngredients, setSelectedIngredients }) => {
  const [availableIngredients, setAvailableIngredients] = useState<IngredientsResponse[]>([]);
  const getToken = useAccessTokenGetter();
  const handleResponse = useHandleResponse();

  useEffect(() => {
    const fetchIngredients = async () => {
      try {
        const token = await getToken();
        const res = await ingredientsService.getIngredients(token);
        const ingredients = await handleResponse(res, (json) => json as IngredientsResponse[]);
        setAvailableIngredients(ingredients);
      } catch (err) {
        console.error("Error cargando ingredientes:", err);
      }
    };
    fetchIngredients();
  }, []);

  const handleAddIngredient = () => {
    setSelectedIngredients([...selectedIngredients, { ingredient: null, quantity: "" }]);
  };

  const handleRemoveIngredient = (index: number) => {
    setSelectedIngredients(selectedIngredients.filter((_, i) => i !== index));
  };

  const handleIngredientChange = (index: number, ingredient: IngredientsResponse | null) => {
    const updated = [...selectedIngredients];
    updated[index].ingredient = ingredient;
    setSelectedIngredients(updated);
  };

  const handleQuantityChange = (index: number, quantity: string) => {
    const updated = [...selectedIngredients];
    updated[index].quantity = quantity;
    setSelectedIngredients(updated);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Typography
        sx={{
          fontSize: "14px !important",
          fontWeight: 600,
          color: "#1f2937 !important",
          marginBottom: "12px !important",
          fontFamily: "var(--font-family) !important",
        }}
      >
        Ingredientes
      </Typography>

      <Stack gap={1.5}>
        {selectedIngredients.map((item, index) => (
          <Box
            key={index}
            sx={{
              display: "flex !important",
              gap: 1,
              alignItems: "center !important",
              padding: "8px !important",
              background: "rgba(156, 163, 175, 0.1) !important",
              border: "1px solid #9ca3af !important",
              borderRadius: "30px !important",
            }}
          >
            <Autocomplete
              options={availableIngredients}
              getOptionLabel={(option) => option.name}
              value={item.ingredient}
              onChange={(_, newValue) => handleIngredientChange(index, newValue)}
              renderInput={(params) => <TextField {...params} placeholder="Seleccionar ingrediente" size="small" />}
              sx={{
                flex: 1,
                "& .MuiOutlinedInput-root": {
                  fontFamily: "var(--font-family) !important",
                  borderRadius: "30px",
                },
              }}
            />
              <TextField
                  placeholder="Q"
                  size="small"
                  value={item.quantity}
                  onChange={(e) => {
                      const value = e.target.value;
                      if (/^\d*$/.test(value)) {
                          handleQuantityChange(index, value);
                      }
                  }}
                  sx={{
                      width: "3rem !important",
                      "& .MuiOutlinedInput-root": {
                          fontFamily: "var(--font-family) !important",
                          borderRadius: "30px",
                      },
                  }}
              />
            <CustomIconButton
              onClick={() => handleRemoveIngredient(index)}
              styles={{
                color: "#ef4444 !important",
                background: "transparent !important",
                ":hover": {
                  background: "rgba(239, 68, 68, 0.1) !important",
                },
              }}
              iconName={"Trash"}
            />
          </Box>
        ))}

        <Box
          onClick={handleAddIngredient}
          sx={{
            display: "flex !important",
            alignItems: "center !important",
            justifyContent: "center !important",
            gap: 1,
            padding: "12px !important",
            border: "2px dashed var(--color-neutral) !important",
            borderRadius: "30px !important",
            cursor: "pointer !important",
            transition: "all 0.2s ease !important",
            "&:hover": {
              background: "rgba(156, 163, 175, 0.1) !important",
            },
          }}
        >
          <Icon size={14} name="Plus" customColor="var(--color-neutral)" />
          <Typography
            sx={{
              fontSize: "14px !important",
              fontWeight: 500,
              color: "var(--color-neutral) !important",
              fontFamily: "var(--font-family) !important",
            }}
          >
            Agregar ingrediente
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
};

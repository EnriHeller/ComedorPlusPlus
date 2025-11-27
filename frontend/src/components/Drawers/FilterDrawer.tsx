import { Box, Checkbox, Divider, Drawer, FormControlLabel, Radio, RadioGroup, Typography } from "@mui/material";
import { useReducer } from "react";

import { DrawerButton, DrawerTitle } from "@/components/Drawers/Utils.tsx";
import { FilterDrawerProps } from "@/utils/interfaces/components/components.ts";

type Filters = {
  categories: string[];
  type: "PRODUCT" | "COMBO" | "";
};

type FilterAction = { type: "categories"; value: string } | { type: "type"; value: "PRODUCT" | "COMBO" | "" };

const filtersReducer = (state: Filters, action: FilterAction): Filters => {
  switch (action.type) {
    case "categories":
      return {
        ...state,
        categories: state.categories.includes(action.value)
          ? state.categories.filter((c) => c !== action.value)
          : [...state.categories, action.value],
      };
    case "type":
      return { ...state, type: action.value };
    default:
      return state;
  }
};

const FilterDrawer = ({ open, onClose, onApply, categories }: FilterDrawerProps) => {
  const [filters, dispatch] = useReducer(filtersReducer, {
    categories: [],
    type: "",
  });

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: "85%", sm: 360 },
          padding: 2,
          backgroundColor: "var(--color-cream)",
        },
      }}
    >
      <DrawerTitle onClose={onClose} title={"Filtrar por"} />
      <Divider sx={{ mb: 2 }} />

      <Typography variant="h6" fontWeight={600}>
        Filtrar por categorías
      </Typography>

      <Box display="flex" flexDirection="column" gap={1} mb={2}>
        {categories.map((cat) => (
          <FormControlLabel
            key={cat.id}
            control={
              <Checkbox
                checked={filters.categories.includes(cat.id)}
                onChange={() => dispatch({ type: "categories", value: cat.id })}
              />
            }
            label={cat.name}
          />
        ))}
      </Box>
      <Divider sx={{ mb: 2 }} />

      <Typography variant="h6" fontWeight={600}>
        Filtrar por tipo de producto
      </Typography>

      <Box display="flex" flexDirection="column" gap={1} mb={2}>
        <RadioGroup
          value={filters.type}
          onChange={(e) =>
            dispatch({
              type: "type",
              value: e.target.value as "PRODUCT" | "COMBO" | "",
            })
          }
        >
          {["PRODUCT", "COMBO"].map((t) => (
            <FormControlLabel key={t} value={t} control={<Radio />} label={t === "PRODUCT" ? "Producto" : "Combo"} />
          ))}
        </RadioGroup>
      </Box>

      <DrawerButton onClose={handleApply} title={"Aplicar filtros"} />
    </Drawer>
  );
};

export default FilterDrawer;

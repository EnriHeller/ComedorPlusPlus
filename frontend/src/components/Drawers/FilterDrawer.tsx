import { Button, Divider, Drawer, FormControlLabel, Radio, RadioGroup } from "@mui/material";
import { useReducer } from "react";

import { DrawerTitle } from "@/components/Drawers/Utils.tsx";
import { FilterDrawerProps } from "@/utils/interfaces/components/components.ts";

type Filters = {
  categories: "VEGAN" | "GLUTENFREE" | "SALADS" | ""
  type: "PRODUCT" | "COMBO" | "";
};

type FilterAction =
    | { type: "categories"; value: "VEGAN" | "GLUTENFREE" | "SALADS" | ""}
    | { type: "type"; value: "PRODUCT" | "COMBO" | "" };

const filtersReducer = (state: Filters, action: FilterAction): Filters => {
    switch (action.type) {
        case "categories":
            return { ...state, categories: action.value };
        case "type":
            return { ...state, type: action.value };
        default:
            return state;
    }
};

const FilterDrawer = ({ open, onClose, onApply }: FilterDrawerProps) => {
    const [filters, dispatch] = useReducer(filtersReducer, {
        categories: "",
        type: ""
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

          {/* Categorías */}
          <RadioGroup
              value={filters.categories}
              onChange={(e) =>
                  dispatch({ type: "categories", value: e.target.value as "VEGAN" | "GLUTENFREE" | "SALADS" | "" })
              }
          >
              {["VEGAN", "GLUTENFREE", "SALADS"].map((cat) => (
                  <FormControlLabel
                      key={cat}
                      value={cat}
                      control={<Radio />}
                      label={cat === "VEGAN" ? "Solo veganos" : cat === "GLUTENFREE" ? "Sin gluten" : "Ensaladas"}
                  />
              ))}
          </RadioGroup>

          {/* Tipo */}
          <RadioGroup
              value={filters.type}
              onChange={(e) =>
                  dispatch({ type: "type", value: e.target.value as "PRODUCT" | "COMBO" | "" })
              }
          >
              {["PRODUCT", "COMBO"].map((t) => (
                  <FormControlLabel
                      key={t}
                      value={t}
                      control={<Radio />}
                      label={t === "PRODUCT" ? "Producto" : "Combo"}
                  />
              ))}
          </RadioGroup>

          <Button
              variant="contained"
              sx={{ mt: 3, backgroundColor: "var(--color-wine)" }}
              fullWidth
              onClick={() => {
                  handleApply()
              }}
          >
              Aplicar filtros
          </Button>
      </Drawer>
  );
};

export default FilterDrawer;

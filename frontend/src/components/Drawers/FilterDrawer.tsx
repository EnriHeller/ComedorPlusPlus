import { Box, Button, Checkbox, Divider, Drawer, FormControlLabel } from "@mui/material";
import { useReducer } from "react";

import { DrawerTitle } from "@/components/Drawers/Utils.tsx";
import { FilterDrawerProps } from "@/utils/interfaces/components/components.ts";

type Filters = {
  vegan: boolean;
  glutenFree: boolean;
  promotions: boolean;
};

const filtersReducer = (state: Filters, action: { type: keyof Filters }) => {
  return {
    ...state,
    [action.type]: !state[action.type],
  };
};

const FilterDrawer = ({ open, onClose, onApply }: FilterDrawerProps) => {
  const [filters, dispatch] = useReducer(filtersReducer, {
    vegan: false,
    glutenFree: false,
    promotions: false,
  });

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  const filterOptions = [
    { key: "vegan", label: "Solo veganos" },
    { key: "glutenFree", label: "Sin gluten" },
    { key: "promotions", label: "Promociones" },
  ];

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

      <Box display="flex" flexDirection="column" gap={1}>
        {filterOptions.map((opt) => (
          <FormControlLabel
            key={opt.key}
            control={
              <Checkbox
                checked={filters[opt.key as keyof typeof filters]}
                onChange={() => dispatch({ type: opt.key as keyof typeof filters })}
              />
            }
            label={opt.label}
          />
        ))}
      </Box>

      <Button variant="contained" sx={{ mt: 3, backgroundColor: "var(--color-wine)" }} fullWidth onClick={handleApply}>
        Aplicar filtros
      </Button>
    </Drawer>
  );
};

export default FilterDrawer;

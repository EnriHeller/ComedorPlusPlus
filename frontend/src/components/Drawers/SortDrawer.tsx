import { Button, Divider, Drawer, FormControlLabel, Radio, RadioGroup } from "@mui/material";
import { useState } from "react";

import { DrawerTitle } from "@/components/Drawers/Utils.tsx";
import { SortDrawerProps } from "@/utils/interfaces/components/components.ts";

const SortDrawer = ({ open, onClose, onSortChange }: SortDrawerProps) => {
  const [selected, setSelected] = useState("price_asc");

  const handleApply = () => {
    onSortChange(selected);
    onClose();
  };

  const sortOptions = [
    { value: "price_asc", label: "Precio: menor a mayor" },
    { value: "price_desc", label: "Precio: mayor a menor" },
    { value: "name_asc", label: "Nombre A-Z" },
    { value: "name_desc", label: "Nombre Z-A" },
  ];

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: { xs: "85%", sm: 300 },
          padding: 2,
          backgroundColor: "var(--color-cream)",
        },
      }}
    >
      <DrawerTitle onClose={onClose} title={"Ordenar por"} />
      <Divider sx={{ mb: 2 }} />

      <RadioGroup value={selected} onChange={(e) => setSelected(e.target.value)}>
        {sortOptions.map((opt) => (
          <FormControlLabel key={opt.value} value={opt.value} control={<Radio />} label={opt.label} />
        ))}
      </RadioGroup>

      <Button variant="contained" sx={{ mt: 3, backgroundColor: "var(--color-wine)" }} fullWidth onClick={handleApply}>
        Aplicar orden
      </Button>
    </Drawer>
  );
};

export default SortDrawer;

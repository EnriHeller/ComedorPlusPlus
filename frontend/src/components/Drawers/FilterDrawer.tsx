import {Box, Checkbox, Divider, Drawer, FormControlLabel } from "@mui/material";
import { useReducer } from "react";

import {DrawerButton, DrawerTitle} from "@/components/Drawers/Utils.tsx";
import { FilterDrawerProps } from "@/utils/interfaces/components/components.ts";

type Filters = {
    categories: string[];
    type: "PRODUCT" | "COMBO" | "";
};

type FilterAction =
    | { type: "categories"; value: string }
    | { type: "type"; value: "PRODUCT" | "COMBO" | "" };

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

const FilterDrawer = ({ open, onClose, onApply }: FilterDrawerProps) => {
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

            <Box display="flex" flexDirection="column" gap={1} mb={2}>
                {["VEGAN", "GLUTENFREE", "SALADS"].map((cat) => (
                    <FormControlLabel
                        key={cat}
                        control={
                            <Checkbox
                                checked={filters.categories.includes(cat)}
                                onChange={() => dispatch({ type: "categories", value: cat })}
                            />
                        }
                        label={cat === "VEGAN" ? "Solo veganos" : cat === "GLUTENFREE" ? "Sin gluten" : "Ensaladas"}
                    />
                ))}
            </Box>

            <Box display="flex" flexDirection="column" gap={1} mb={2}>
                {["PRODUCT", "COMBO"].map((t) => (
                    <FormControlLabel
                        key={t}
                        control={
                            <Checkbox
                                checked={filters.type === t}
                                onChange={() =>
                                    dispatch({
                                        type: "type",
                                        value: (filters.type === t ? "" : t) as "PRODUCT" | "COMBO" | "",
                                    })
                                }
                            />
                        }
                        label={t === "PRODUCT" ? "Producto" : "Combo"}
                    />
                ))}
            </Box>

            <DrawerButton onClose={handleApply} title={"Aplicar filtros"} />
        </Drawer>
    );
};


export default FilterDrawer;

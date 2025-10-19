import { FC } from "react";
import { Paper, InputBase, IconButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import {SearchBarProps} from "@/utils/interfaces/components/SearchBarProps.ts";

const SearchBar: FC<SearchBarProps> = ({ placeholder = "Buscar..." }) => {

    return (
        <Paper
            component="form"
            sx={{
                p: "0.125rem 0.25rem",
                display: "flex",
                alignItems: "center",
                width: "80%",
                borderRadius: "1.5rem",
                boxShadow: "0 0.125rem 0.5rem rgba(0,0,0,0.1)"
            }}
        >
            <InputBase
                sx={{ ml: 1, flex: 1 }}
                placeholder={placeholder}
                inputProps={{ "aria-label": "search" }}
            />
            <IconButton type="submit" sx={{ p: "10px", color: 'var(--color-cream)'}} aria-label="search">
                <SearchIcon />
            </IconButton>
        </Paper>
    );
};

export default SearchBar;
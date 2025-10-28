import SearchIcon from "@mui/icons-material/Search";
import { IconButton, InputBase, Paper } from "@mui/material";
import {FC, useState} from "react";

import { SearchBarProps } from "@/utils/interfaces/components/SearchBarProps.ts";

const SearchBar: FC<SearchBarProps> = ({ placeholder = "Buscar...", onSearch }) => {
    const [searchValue, setSearchValue] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSearch(searchValue);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchValue(value);
        onSearch(value);
    };

    return (
        <Paper
            component="form"
            onSubmit={handleSubmit}
            sx={{
                p: "0.125rem 0.25rem",
                display: "flex",
                alignItems: "center",
                width: {
                    xs: "85%",
                    sm: "97%",
                },
                minWidth: "12rem",
                marginLeft: {
                    xs: "3rem",
                    sm: 0,
                },
                marginRight: {
                    xs: "-8rem",
                    md: 0,
                },
                borderRadius: "1.5rem",
                boxShadow: "0 0.125rem 0.5rem rgba(0,0,0,0.1)",
            }}
        >
            <InputBase
                sx={{ ml: 1, flex: 1 }}
                placeholder={placeholder}
                value={searchValue}
                onChange={handleChange}
                inputProps={{ "aria-label": "search" }}
            />
            <IconButton type="submit" sx={{ p: "10px", color: "var(--color-cream)" }} aria-label="search">
                <SearchIcon />
            </IconButton>
        </Paper>
    );
};

export default SearchBar;

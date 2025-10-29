import {Button} from "@mui/material";

export const GestorButton = ({onClick, text}  :any) => {
    return(
        <Button
            sx={{
                width: "7rem",
                background: "rgba(156, 163, 175, 0.1) !important",
                border: "1px solid #9ca3af !important",
                borderRadius: "20px !important",
                padding: "6px 16px !important",
                transform: "none !important",
                color: "#9ca3af !important",
                textTransform: "none !important",
                fontWeight: 500,
                fontSize: "12px",
                fontFamily: "var(--font-family) !important",
                "&:hover": {
                    backgroundColor: "rgba(156, 163, 175, 0.2) !important",
                    transform: "none !important",
                    boxShadow: "0 4px 12px rgba(156, 163, 175, 0.3) !important",
                },
            }}
            onClick={onClick}
        >
            {text}
        </Button>
    );
};
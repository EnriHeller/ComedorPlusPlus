import { useState, useCallback } from "react";
import { SnackbarShortProps, SnackType } from "@/utils/interfaces/components/SnackbarProps";

export const useSnackbar = () => {
    const [snackBarProps, setSnackBarProps] = useState<SnackbarShortProps>({
        open: false,
        message: "",
        type: "",
        description: "",
    });

    const showSnackbar = useCallback(
        (message: string, type: SnackType, description = "") => {
            setSnackBarProps(prev => ({ ...prev, open: false }));
            setTimeout(() => {
                setSnackBarProps({ open: true, message, type, description });
            }, 50);
        },
        []
    );

    const closeSnackbar = useCallback(() => {
        setSnackBarProps(prev => ({ ...prev, open: false }));
    }, []);

    return { snackBarProps, showSnackbar, closeSnackbar };
};

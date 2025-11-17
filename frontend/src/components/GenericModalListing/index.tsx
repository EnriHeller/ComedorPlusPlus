import {useEffect, useState} from "react";
import {Box, Dialog, DialogContent, Stack, Typography} from "@mui/material";
import {CloseButton} from "@/components/CustomModal/Utils.tsx";

interface GenericTableModalProps<T> {
    open: boolean;
    setOpenModal: (open: boolean) => void;
    title: string;
    fetchFn: (token: string, id: string | number) => Promise<T[]>;
    id: string | number;
    getToken: () => Promise<string>;
    itemKey?: keyof T;
    itemName?: keyof T;
    itemQuantity?: keyof T;
    columnTitles?: string[];
    columnKeys?: (keyof T)[];
}

export const GenericTableModal = <T,>({
   open,
   setOpenModal,
                                          title,
                                          fetchFn,
                                          id,
                                          getToken,
                                          itemKey,
                                          itemName,
                                          itemQuantity,
                                          columnTitles,
                                          columnKeys,
                                      }: GenericTableModalProps<T>) => {
    const [data, setData] = useState<T[]>([]);
    const [loading, setLoading] = useState(false);

    const handleClose = () => {
        setOpenModal(false);
        setData([]);
    };

    const loadData = async () => {
        try {
            setLoading(true);
            const token = await getToken();
            const res = await fetchFn(token, id);
            setData(res);
        } catch {
            setData([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!open || !fetchFn || !id || !getToken) return;


        loadData();
    }, [open, id, fetchFn, getToken]);

    // Genera columnas automáticamente si se pasaron los 3 props simples
    const finalColumnTitles =
        columnTitles || (itemKey && itemName && itemQuantity ? ["ID", "Nombre", "Cantidad"] : []);
    const finalColumnKeys =
        columnKeys || (itemKey && itemName && itemQuantity ? [itemKey, itemName, itemQuantity] : []);

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            sx={{ "& .MuiDialog-paper": { width: { xs: "calc(100vw - 4rem)", sm: "25rem" } } }}
        >
            <DialogContent
                sx={{ padding: { xs: "0.75rem", sm: "1.5rem" }, display: "flex", flexDirection: "column", gap: 2 }}
            >
                <CloseButton setOpenModal={setOpenModal} open={open} />
                <Stack gap={2} sx={{ overflowY: "auto", paddingRight: "0.3rem" }}>
                    <Typography sx={{ fontWeight: 700, fontSize: "1.2rem" }}>{title}</Typography>

                    {loading ? (
                        <Typography sx={{ textAlign: "center", padding: "2rem" }}>Cargando...</Typography>
                    ) : data.length > 0 ? (
                        <Stack gap={1.5}>
                            {data.map((item, idx) => (
                                <Box
                                    key={idx}
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        padding: "12px 16px",
                                        background: "rgba(156, 163, 175, 0.1)",
                                        border: "1px solid #9ca3af",
                                        borderRadius: "30px",
                                        "&:hover": { background: "rgba(156, 163, 175, 0.2)", transform: "translateX(4px)" },
                                    }}
                                >
                                    {finalColumnKeys.map((key, i) => (
                                        <Typography
                                            key={i}
                                            sx={{
                                                fontSize: i === 0 ? "12px" : "14px",
                                                fontWeight: i === 0 ? 600 : 500,
                                                color: "#1f2937",
                                                minWidth: "max-content",
                                            }}
                                        >
                                            {finalColumnTitles[i]}: {String(item[key])}
                                        </Typography>
                                    ))}
                                </Box>
                            ))}
                        </Stack>
                    ) : (
                        <Box sx={{ textAlign: "center", padding: "2rem", color: "#9ca3af", fontStyle: "italic" }}>
                            <Typography>No hay elementos para mostrar</Typography>
                        </Box>
                    )}
                </Stack>
            </DialogContent>
        </Dialog>
    );
};
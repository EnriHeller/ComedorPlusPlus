import {Stack, Typography} from "@mui/material";
import CustomIconButton from "@/components/CustomIconButton/CustomIconButton.tsx";

export const CartItem = ({item, remove, updateQuantity} :any) => {
    return (
        <Stack key={item.id} spacing={1} sx={{ pb: 2, borderBottom: "1px solid #eee", padding: "0.5rem" }}>
            <Stack direction="row" justifyContent="space-between" alignItems="start">
                <Typography fontWeight={500}>{item.name}</Typography>
                <CustomIconButton
                    iconName="Trash"
                    iconColor="#ef4444"
                    iconSize={14}
                    onClick={() => remove(item.id)}
                    styles={{
                        background: "transparent !important",
                        padding: "8px !important",
                        borderRadius: "15px !important",
                        transition: "all 0.2s ease !important",
                        border: "1px solid transparent !important",
                        cursor: "pointer !important",
                        display: "inline-flex !important",
                        alignItems: "center !important",
                        justifyContent: "center !important",

                        ":hover": {
                            background: "rgba(239, 68, 68, 0.1) !important",
                            border: "1px solid rgba(239, 68, 68, 0.2) !important",
                            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1) !important",
                        },
                    }}
                />
            </Stack>

            <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="body2" color="text.secondary">
                    ${item.price.toFixed(2)}
                </Typography>

                <Stack direction="row" alignItems="center" spacing={1}>
                    <CustomIconButton
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        iconName="Minus"
                        iconSize={14}
                        styles={{
                            background: "transparent !important",
                            padding: "4px !important",
                            borderRadius: "15px !important",
                            transition: "all 0.2s ease !important",
                            cursor: "pointer !important",
                            display: "inline-flex !important",
                            alignItems: "center !important",
                            justifyContent: "center !important",

                            ":hover": {
                                background: "linear-gradient(135deg, #e5e7eb 0%, #d1d5db 100%) !important",
                                border: "1px solid #9ca3af !important",
                                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1) !important",
                            },
                        }}
                    />

                    <Typography
                        sx={{
                            fontWeight: 600,
                            fontSize: "16px",
                            minWidth: "32px",
                            textAlign: "center",
                            color: "#1f2937",
                            userSelect: "none",
                        }}
                    >
                        {item.quantity}
                    </Typography>

                    <CustomIconButton
                        iconName="Plus"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        iconSize={14}
                        styles={{
                            background: "transparent !important",
                            padding: "4px !important",
                            borderRadius: "15px !important",
                            transition: "all 0.2s ease !important",
                            cursor: "pointer !important",
                            display: "inline-flex !important",
                            alignItems: "center !important",
                            justifyContent: "center !important",

                            ":hover": {
                                background:
                                    "linear-gradient(135deg, rgba(34, 197, 94, 0.15) 0%, rgba(34, 197, 94, 0.25) 100%) !important",
                                border: "1px solid #22c55e !important",
                                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1) !important",
                            },
                        }}
                    />
                </Stack>
            </Stack>

            <Typography variant="body2" fontWeight={600} textAlign="right">
                Subtotal: ${(item.subtotal).toFixed(2)}
            </Typography>
        </Stack>
    )
};
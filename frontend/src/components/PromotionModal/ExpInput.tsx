import {ExpType} from "@/utils/constants/mappings.ts";
import {Stack, TextField} from "@mui/material";
import {GeneralSelector} from "@/components/Selectors/GeneralSelector.tsx";

export const ExpirationInput = ({ expType, expirationValue, setExpirationValue } :any) => {
    switch (expType) {
        case ExpType.DATE:
            return (
                <TextField
                    label="Fecha de vencimiento"
                    type="date"
                    value={expirationValue}
                    onChange={(e) => setExpirationValue(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    sx={{ width: "160px" }}
                />
            );

        case ExpType.DAY:
            return (
                <GeneralSelector
                    value={expirationValue}
                    onChange={setExpirationValue}
                    label="Día"
                    options={[
                        { value: "MONDAY", label: "Lunes" },
                        { value: "TUESDAY", label: "Martes" },
                        { value: "WEDNESDAY", label: "Miércoles" },
                        { value: "THURSDAY", label: "Jueves" },
                        { value: "FRIDAY", label: "Viernes" },
                        { value: "SATURDAY", label: "Sábado" },
                        { value: "SUNDAY", label: "Domingo" },
                    ]}
                />
            );

        case ExpType.HOUR:
            return (
                <Stack direction="row" gap={2}>
                    <TextField
                        label="Desde"
                        type="time"
                        value={expirationValue.start}
                        onChange={(e) =>
                            setExpirationValue({
                                ...expirationValue,
                                start: e.target.value
                            })
                        }
                        InputLabelProps={{ shrink: true }}
                        sx={{ width: "120px" }}
                    />

                    <TextField
                        label="Hasta"
                        type="time"
                        value={expirationValue.end}
                        onChange={(e) =>
                            setExpirationValue({
                                ...expirationValue,
                                end: e.target.value
                            })
                        }
                        InputLabelProps={{ shrink: true }}
                        sx={{ width: "120px" }}
                    />
                </Stack>
            );

        default:
            return null;
    }
};


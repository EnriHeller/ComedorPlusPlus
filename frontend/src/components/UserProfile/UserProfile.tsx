import { useState } from "react";
import { Edit as EditIcon, Save as SaveIcon, Cancel as CancelIcon, PhotoCamera } from "@mui/icons-material";
import {UserData} from "@/utils/interfaces/services.ts";
import {Avatar, Box, Button, FormControl, IconButton, InputLabel, MenuItem, Paper, Select, Stack, TextField, Typography } from "@mui/material";

export const UserProfile = () => {
    const [isEditing, setIsEditing] = useState(false);
    const [userData, setUserData] = useState<UserData>({
        name: "Juan",
        surname: "Pérez",
        email: "juan.perez@example.com",
        pfp: "",
        age: 28,
        gender: "Masculino",
        address: "Av. Corrientes 1234, CABA",
    });
    const [editedData, setEditedData] = useState<UserData>(userData);

    const fields = [
        {label: 'Nombre', value: (isEditing ? editedData.name : userData.name), onChange: ((e: { target: { value: string | number; }; }) => handleChange("name", e.target.value)),  },
        {label: 'Apellido', value: (isEditing ? editedData.surname : userData.surname), onChange: ((e: { target: { value: string | number; }; }) => handleChange("surname", e.target.value)),},
        {label: 'Email', value: (isEditing ? editedData.email : userData.email), onChange: ((e: { target: { value: string | number; }; }) => handleChange("email", e.target.value)),},
        {label: 'Edad', value: (isEditing ? editedData.age : userData.age), onChange: ((e: { target: { value: string | number; }; }) => handleChange("age", e.target.value)),},
        {label: 'Dirección', value: (isEditing ? editedData.address : userData.address), onChange: ((e: { target: { value: string | number; }; }) => handleChange("address", e.target.value)),},
    ]

    const handleEdit = () => {
        setIsEditing(true);
        setEditedData(userData);
    };

    const handleSave = () => {
        setUserData(editedData);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditedData(userData);
        setIsEditing(false);
    };

    const handleChange = (field: keyof UserData, value: string | number) => {
        setEditedData({ ...editedData, [field]: value });
    };

    const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setEditedData({ ...editedData, pfp: reader.result as string });
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <Stack
            sx={{
                width: "100%",
                height: "100%",
                overflow: "auto",
                bgcolor: "var(--color-light)",
                p: { xs: 2, sm: 3, md: 4 },
            }}
        >
            <Paper
                elevation={3}
                sx={{
                    maxWidth: 900,
                    width: "100%",
                    mx: "auto",
                    p: { xs: 2, sm: 3, md: 4 },
                    borderRadius: 3,
                    background: "linear-gradient(to bottom, #FFF7EE, #FFFFFF)",
                }}
            >
                {/* Header */}
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={4}
                    flexWrap="wrap"
                    gap={2}
                >
                    <Typography
                        variant="h4"
                        sx={{
                            color: "var(--color-primary)",
                            fontWeight: 600,
                            fontSize: { xs: "1.5rem", sm: "2rem", md: "2.125rem" },
                        }}
                    >
                        Mi Perfil
                    </Typography>

                    {!isEditing ? (
                        <Button
                            variant="contained"
                            startIcon={<EditIcon />}
                            onClick={handleEdit}
                            sx={{
                                background: "var(--gradient-primary)",
                                color: "#fff",
                                textTransform: "none",
                                px: 3,
                                py: 1,
                                borderRadius: 2,
                                "&:hover": {
                                    background: "var(--gradient-accent)",
                                },
                            }}
                        >
                            Editar Perfil
                        </Button>
                    ) : (
                        <Stack direction="row" gap={1} flexWrap="wrap">
                            <Button
                                variant="contained"
                                startIcon={<SaveIcon />}
                                onClick={handleSave}
                                sx={{
                                    background: "var(--gradient-primary)",
                                    color: "#fff",
                                    textTransform: "none",
                                    "&:hover": {
                                        background: "var(--gradient-accent)",
                                    },
                                }}
                            >
                                Guardar
                            </Button>
                            <Button
                                variant="outlined"
                                startIcon={<CancelIcon />}
                                onClick={handleCancel}
                                sx={{
                                    borderColor: "var(--color-secondary)",
                                    color: "#fff",
                                    textTransform: "none",
                                    "&:hover": {
                                        background: "var(--gradient-accent)",
                                    },
                                }}
                            >
                                Cancelar
                            </Button>
                        </Stack>
                    )}
                </Stack>

                <Stack alignItems="center" mb={4}>
                    <Box position="relative">
                        <Avatar
                            src={isEditing ? editedData.pfp : userData.pfp}
                            sx={{
                                width: { xs: 120, sm: 150, md: 180 },
                                height: { xs: 120, sm: 150, md: 180 },
                                border: "4px solid var(--color-primary)",
                                boxShadow: "0 4px 12px rgba(36, 16, 35, 0.2)",
                            }}
                        >
                            <Typography variant="h2" color="var(--color-primary)">
                                {userData.name[0]}
                                {userData.surname[0]}
                            </Typography>
                        </Avatar>

                        {isEditing && (
                            <IconButton
                                component="label"
                                sx={{
                                    position: "absolute",
                                    bottom: 0,
                                    right: 0,
                                    bgcolor: "var(--color-primary)",
                                    color: "#fff",
                                    "&:hover": {
                                        bgcolor: "var(--color-secondary)",
                                    },
                                }}
                            >
                                <PhotoCamera />
                                <input
                                    type="file"
                                    hidden
                                    accept="image/*"
                                    onChange={handlePhotoUpload}
                                />
                            </IconButton>
                        )}
                    </Box>

                    <Typography
                        variant="h5"
                        mt={2}
                        color="var(--color-primary)"
                        fontWeight={600}
                    >
                        {userData.name} {userData.surname}
                    </Typography>
                    <Typography variant="body2" color="var(--color-neutral)">
                        {userData.email}
                    </Typography>
                </Stack>

                <Box display="grid"
                     gridTemplateColumns={{ xs: "1fr", sm: "1fr 1fr" }}
                     gap={3}>
                    {fields.map((field, index) => (
                        <Box sx={{xs: 12, sm: 6}} key={index}>
                            <TextField
                                fullWidth
                                label={field.label}
                                value={field.value}
                                onChange={field.onChange}
                                disabled={!isEditing}
                                sx={{
                                    "& .MuiOutlinedInput-root": {
                                        "&.Mui-disabled": {
                                            bgcolor: "var(--color-light)",
                                        },
                                        "& fieldset": {
                                            borderColor: "var(--color-accent)",
                                        },
                                        "&:hover fieldset": {
                                            borderColor: "var(--color-primary)",
                                        },
                                        "&.Mui-focused fieldset": {
                                            borderColor: "var(--color-primary)",
                                        },
                                    },
                                    "& .MuiInputLabel-root.Mui-focused": {
                                        color: "var(--color-primary)",
                                    },
                                }}
                            />
                        </Box>
                    ))}

                    <Box sx={{xs: 12, sm: 6}}>
                        <FormControl
                            fullWidth
                            disabled={!isEditing}
                            sx={{
                                "& .MuiOutlinedInput-root": {
                                    "&.Mui-disabled": {
                                        bgcolor: "var(--color-light)",
                                    },
                                    "& fieldset": {
                                        borderColor: "var(--color-accent)",
                                    },
                                    "&:hover fieldset": {
                                        borderColor: "var(--color-primary)",
                                    },
                                    "&.Mui-focused fieldset": {
                                        borderColor: "var(--color-primary)",
                                    },
                                },
                                "& .MuiInputLabel-root.Mui-focused": {
                                    color: "var(--color-primary)",
                                },
                            }}
                        >
                            <InputLabel>Género</InputLabel>
                            <Select
                                value={isEditing ? editedData.gender : userData.gender}
                                label="Género"
                                onChange={(e) => handleChange("gender", e.target.value)}
                            >
                                <MenuItem value="Masculino">Masculino</MenuItem>
                                <MenuItem value="Femenino">Femenino</MenuItem>
                                <MenuItem value="No binario">No binario</MenuItem>
                                <MenuItem value="Prefiero no decir">Prefiero no decir</MenuItem>
                            </Select>
                        </FormControl>
                    </Box>
                </Box>
            </Paper>
        </Stack>
    );
};
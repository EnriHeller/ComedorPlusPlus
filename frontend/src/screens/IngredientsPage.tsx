import { useEffect, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import AsideBar from "@/components/AsideBar/AsideBar.tsx";
import {Stack} from "@mui/material";
import {GestorModule} from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import { ProductsResponse } from "@/utils/interfaces/services";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext";
import { ingredientsService } from "@/services/IngredientService";

export const IngredientsPage = () => {

    const [data, setData] = useState<ProductsResponse[]>([]);
    const getAccessToken = useAccessTokenGetter();
    const handleResponse = useHandleResponse();

    useEffect(() => {
        const fetchIngredients = async () => {
        try {
            const token = await getAccessToken();
            const ingredients = await ingredientsService.getIngredients(token);

            setData(ingredients);
        } catch (err) {
            console.error("Error al cargar ingredientes:", err);
        }
        };

        fetchIngredients();
    }, [getAccessToken, handleResponse]);

    const columns: ColumnDef<any>[] = [
        { accessorKey: "name", header: "Nombre" },
        { accessorKey: "price", header: "Precio" },
        { accessorKey: "stock", header: "Stock" },
        { accessorKey: "actions", header: "Acciones"},
    ];

    return (
        <Stack
            flexDirection={'row'}
            margin={0}
            height={"100%"}
        >
            <AsideBar />
            <GestorModule data={data} columns={columns} name='ingredientes'/>
        </Stack>
    );
};

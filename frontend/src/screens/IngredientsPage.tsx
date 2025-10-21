import { useEffect, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import AsideBar from "@/components/AsideBar/AsideBar.tsx";
import {Stack} from "@mui/material";
import {GestorModule} from "@/components/ProductsGestorModule/ProductsGestorModule.tsx";
import { IngredientsResponse } from "@/utils/interfaces/services";
import { useAccessTokenGetter, useHandleResponse } from "@/services/TokenContext";
import { ingredientsService } from "@/services/IngredientService";
import ModalConfigs from "@/components/CustomModal/ModalConfigs";
import { CreateIngredientModal } from "@/components/IngredientModal/CreateIngredientModal";
import { Ingredient } from "@/utils/interfaces/components/ingredientCard";
import { ActionsCell } from "@/components/ActionsCell";

export const IngredientsPage = () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [openModal, setOpenModal] = useState<boolean>(false);
    const [selectedIngredient, setSelectedIngredient] = useState<Ingredient>();
    const [data, setData] = useState<IngredientsResponse[]>([]);
    const getToken = useAccessTokenGetter();
    const handleResponse = useHandleResponse();

    const fetchIngredients = async () => {
        try {
            const token = await getToken();
            const response = await ingredientsService.getIngredients(token);
            const ingredients = await handleResponse(response, (json) => json as IngredientsResponse[]);
            setData(ingredients);
        } catch (err) {
            console.error("Error al cargar ingredientes:", err);
        }
    };

    useEffect(() => {
        fetchIngredients();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleDelete = async () => {
        if (!selectedIngredient?.id) return;

        try {
            const token = await getToken();
            await ingredientsService.deleteIngredient(token, selectedIngredient.id);
        } catch (_e) {
        //
        }
    };

    const columns: ColumnDef<IngredientsResponse>[] = [
        { accessorKey: "name", header: "Nombre" },
        { accessorKey: "price", header: "Precio" },
        { accessorKey: "quantity", header: "Stock" },
        {
          accessorKey: "actions",
          header: "Acciones",
          cell: ({ row }) => (
            <ActionsCell
              row={row}
              handleDelete={handleDelete}
              setSelectedProduct={setSelectedIngredient}
              setOpenModal={setOpenModal}
            />
          ),
        },
    ];

    const  { Modals } = ModalConfigs()

    return (
        <Stack
            flexDirection={'row'}
            margin={0}
            height={"100%"}
        >   
            <Modals />
            <AsideBar />
            <GestorModule data={data} columns={columns} name='ingredientes' setOpenModal={setOpenModal}/>
            <CreateIngredientModal open={openModal} setOpenModal={setOpenModal} id={selectedIngredient?.id || undefined} type={"ingredient"}/>
        </Stack>
    );
};

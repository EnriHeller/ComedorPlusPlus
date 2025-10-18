import {Stack} from "@mui/material";
import SearchBar from "@/components/SearchBar/SearchBar.tsx";
import {productsService} from "@/services/ProductService.ts";
import {ProductsResponse} from "@/utils/interfaces/services.ts";
import {useEffect, useState} from "react";
import {useAccessTokenGetter} from "@/services/TokenContext.tsx";

const MenuModule = () => {
    const [_products, setProducts] = useState<ProductsResponse | undefined>(undefined);
    const getToken = useAccessTokenGetter();

    const fetchData = async () => {
        try {
            const token = await getToken();
            const response = await productsService.getProducts(token);
            setProducts(response);
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <Stack marginTop={'1rem'} marginX={'1rem'} width="100%">
            <SearchBar/>

        </Stack>
    )

}

export default MenuModule;
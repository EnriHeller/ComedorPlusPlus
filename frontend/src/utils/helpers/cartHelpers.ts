export const removeItem = async (
    deleteFn: (token: string, body: any) => Promise<any>,
    id: string,
    errorMsg: string,
    getToken: () => Promise<string>,
    showSnackbar: any,
    fetchCart: () => void,
    cartId: string,
    idKey: string,
) => {
    const body = {
        cartId,
        [idKey]: id
    };
    try {
        const token = await getToken();
        await deleteFn(token, body);
        fetchCart();
    } catch {
        showSnackbar(errorMsg, "error", "Por favor, verifique los datos e intente nuevamente más tarde.");
    }
};

export const updateQuantity = async (
    updateFn: (token: string, body: any) => Promise<any>,
    idKey: string,
    id: string,
    quantity: number,
    cartId: string,
    errorMsg: string,
    getToken: () => Promise<string>,
    showSnackbar: any,
    fetchCart: () => void,
) => {
    const body = {
        quantity,
        cartId,
        [idKey]: id
    };

    try {
        const token = await getToken();
        await updateFn(token, body);
        fetchCart()
    } catch {
        showSnackbar(errorMsg, "error", "Por favor, verifique los datos e intente nuevamente más tarde.");
    }
};

export const addItem = async <T extends "productId" | "comboId">(
    updateFn: (token: string, body: any) => Promise<any>,
    idKey: T,
    id: string,
    quantity: number,
    errorMsg: string,
    getToken: () => Promise<string>,
    showSnackbar: any,
    cartId: string,
    onSuccess?: () => void
) => {
    try {
        const body = {
            quantity,
            cartId,
            [idKey]: id
        };
        console.log("cart id", cartId)
        const token = await getToken();
        await updateFn(token, body);
        if (onSuccess) onSuccess();
    } catch (error) {
        console.log(error)
        showSnackbar(errorMsg, "error", "Por favor, verifique los datos e intente nuevamente más tarde.");
    }
};
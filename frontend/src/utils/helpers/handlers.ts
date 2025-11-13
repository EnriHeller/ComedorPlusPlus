export async function handleDeleteWithSnackbar(
    getToken: () => Promise<string>,
    deleteFn: (token: string, id: number | string) => Promise<void>,
    id: number | string | undefined,
    fetchData: () => Promise<void>,
    showSnackbar: (title: string, type: "success" | "error", message: string) => void,
    errorMessage: string
) {
    if (!id) return;

    try {
        const token = await getToken();
        await deleteFn(token, id);
        await fetchData();
    } catch {
        showSnackbar(
            errorMessage,
            "error",
            "Por favor, verifique los datos e intente nuevamente más tarde."
        );
    }
}


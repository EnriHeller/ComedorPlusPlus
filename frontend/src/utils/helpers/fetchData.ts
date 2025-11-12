export async function fetchDataWithSnackbar<T>(
  getToken: () => Promise<string>,
  handleResponse: (res: Response, parser: (json: any) => T[]) => Promise<T[]>,
  serviceFn: (token: string) => Promise<Response>,
  setData: (data: T[]) => void,
  showSnackbar: (title: string, type: "success" | "error", message: string) => void,
  errorMessage: string,
) {
  try {
    const token = await getToken();
    const response = await serviceFn(token);
    const data = await handleResponse(response, (json) => json as T[]);
    setData(data);
  } catch {
    showSnackbar(errorMessage, "error", "Por favor, verifique los datos e intente nuevamente más tarde.");
  }
}

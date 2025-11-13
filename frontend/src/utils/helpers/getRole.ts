import { useToken } from "@/services/TokenContext.tsx";

const NO_ROLE = "Sin rol";
const NO_ID = "Sin ID";
const LOGGED_IN_STATUS = "LOGGED_IN";
export const LOGGED_OUT_STATUS = "LOGGED_OUT";

export function useUserRole() {
  const [tokenState] = useToken();
  return tokenState.state === LOGGED_IN_STATUS ? tokenState.tokens.role : NO_ROLE;
}

export function useUserId() {
  const [tokenState] = useToken();
  return tokenState.state === "LOGGED_IN" ? tokenState.tokens.id : NO_ID;
}

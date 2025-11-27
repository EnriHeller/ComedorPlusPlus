import { Box } from "@mui/material";

import { MyOrdersList } from "@/components/MyOrdersList";
import type { OrdersResponse } from "@/utils/interfaces/services/order";

interface MyOrdersSectionProps {
  orders: OrdersResponse[];
  loading: boolean;
  onCancelOrder: (orderId: string) => Promise<void>;
  getToken: () => Promise<string>;
  handleResponse: (response: Response, parser: (json: any) => any) => Promise<any>;
}

export const MyOrdersSection = ({ orders, loading, onCancelOrder, getToken, handleResponse }: MyOrdersSectionProps) => {
  if (loading) return null;

  return (
    <Box>
      <MyOrdersList orders={orders} onCancelOrder={onCancelOrder} getToken={getToken} handleResponse={handleResponse} />
    </Box>
  );
};

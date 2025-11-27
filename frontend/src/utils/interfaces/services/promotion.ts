/**
 * Interfaces para servicios de promociones
 */
import { ExpType, ItemType, PromoType } from "@/utils/constants/mappings.ts";

export interface PromotionReq {
  name: string;
  photo: File;
  photoUrl: string;
  description: string;
  params: string;
  type: PromoType;
  expirationType: ExpType;
  expirationValue: string;
  items: {
    itemId: string;
    itemType: ItemType;
  }[];
}

export interface PromotionRes {
  id: string;
  name: string;
  description: string;
  type: PromoType;
  photo: string;
  photoUrl: string;
  isExpired: boolean;
}

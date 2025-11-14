import {UnifiedSelector} from "@/components/PromotionModal/UnifiedSelector.tsx";
import {PromoType} from "@/utils/constants/mappings.ts";

export const PromoTargets = ({ promoType, targets, setTargets }: any) => {
    switch (promoType) {
        case PromoType.DISCOUNT:
        case PromoType.NXM:
            return (
                <UnifiedSelector
                    label="Aplicado a"
                    value={targets[0] || null}
                    onChange={(val) => setTargets([val])}
                />
            );
        default:
            return null;
    }
};
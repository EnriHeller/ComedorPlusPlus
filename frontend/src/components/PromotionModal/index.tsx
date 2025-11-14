import {Dialog, DialogContent, Stack} from "@mui/material";
import {dialogContentStyles, dialogStyles} from "@/styles/styles.ts";
import {CloseButton, FieldsInput, FinalButton, ModalTitle} from "@/components/CustomModal/Utils.tsx";
import {UploadImage} from "@/components/CustomModal/uploadImage.tsx";
import {useEffect, useState} from "react";
import {ExpType, ItemType, PromoType} from "@/utils/constants/mappings.ts";
import {GeneralSelector} from "@/components/Selectors/GeneralSelector.tsx";
import {PromotionModalProps} from "@/utils/interfaces/components/components.ts";
import {PromoParams} from "@/components/PromotionModal/PromoParams.tsx";
import {ExpirationInput} from "@/components/PromotionModal/ExpInput.tsx";
import {PromoTargets} from "@/components/PromotionModal/PromoItems.tsx";
import {useAccessTokenGetter} from "@/services/TokenContext.tsx";
import {PromotionReq} from "@/utils/interfaces/services.ts";
import {promotionService} from "@/services/PromotionsService.ts";
import {toBase64} from "@/utils/helpers/toBase64.ts";

export const PromotionModal = ({
    setOpenModal,
    open,
    isCreate,
    showSnackbar
}: PromotionModalProps) =>
{
    const getToken = useAccessTokenGetter();

    const [image, setImage] = useState<File | null>(null);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [preview, setPreview] = useState<string | null>(null);
    const [promoType, setPromoType] = useState<PromoType>(PromoType.DISCOUNT);
    const [expType, setExpType] = useState<ExpType>(ExpType.DATE);
    const [params, setParams] = useState<any>({});
    const [targets, setTargets] = useState<{ itemId: string; itemType: ItemType }[]>([]);
    const [expirationValue, setExpirationValue] = useState({
        start: "",
        end: ""
    });

    const fields = [
        { label: "Nombre", value: name, onChange: setName, multiline: false, required: isCreate },
        { label: "Descripción", value: description, onChange: setDescription, multiline: true, required: isCreate },
    ];

    const defineParams = () => {
        if (promoType === PromoType.NXM || promoType === PromoType.GIFT) {
            return `${params.N},${params.M}`;
        } else if (promoType === PromoType.DISCOUNT) {
            return`${params.percentage}%`;
        } else {
            return `${params.A.itemId},${params.B.itemId}`;
        }
    }

    const defineExpiration = () => {
        if (expType === ExpType.DATE) {
            return new Date(String(expirationValue)).toISOString();
        } else if (expType === ExpType.DAY) {
            return expirationValue;
        } else if (expType === ExpType.HOUR) {
            return `${expirationValue.start},${expirationValue.end}`;
        }
    };

    const defineItems = () => {
        if (promoType === PromoType.GIFT) {
            return [{itemId: params.B.itemId, itemType: params.B.itemType }];
        } else {
            return targets
        }
    }

    const handleOnClick = async () => {
        const body = {
            name,
            description,
            params: defineParams(),
            type: promoType,
            expirationType: expType,
            expirationValue: defineExpiration(),
            items: defineItems(),
            photoUrl: image?.name,
            photo: ""
        };

        try {
            if (image) {
                const base64 = await toBase64(image);
                body.photo = base64;
            }
            const token = await getToken();
            await promotionService.createPromotion(token, body as unknown as PromotionReq);
            showSnackbar("Promoción creada exitosamente", "success", "");
        } catch (err) {
            showSnackbar(
                "No se ha podido crear la promoción",
                "error",
                "Por favor, intenta nuevamente más tarde"
            );
        }
    };

    useEffect(() => {
        setParams({});
    }, [promoType]);
    return (
        <Dialog open={open} onClose={() => {setOpenModal(!open)}} sx={dialogStyles}>
            <DialogContent sx={dialogContentStyles}>
                <CloseButton setOpenModal={setOpenModal} open={open} />
                <Stack
                    gap={2}
                    sx={{
                        overflowY: "auto",
                        paddingRight: { xs: "0.25rem", sm: "0.3rem" },
                        "& > *": { maxWidth: "100%" },
                    }}
                >
                    <ModalTitle title={`${isCreate ? "Crear nueva" : "Editar"} promoción`} />
                    <UploadImage setImage={setImage} setPreview={setPreview} preview={preview} />
                    <FieldsInput fields={fields} />
                    <GeneralSelector
                        value={promoType}
                        onChange={setPromoType}
                        options={[
                            { value: PromoType.DISCOUNT, label: "Descuento" },
                            { value: PromoType.GIFT, label: "Ítem de regalo" },
                            { value: PromoType.NXM, label: "Llevando X pagas Y" },
                        ]}
                        label={"Tipo de promoción"}
                    />

                    <PromoParams promoType={promoType} params={params} setParams={setParams} />
                    <GeneralSelector
                        value={expType}
                        onChange={setExpType}
                        options={[
                            { value: ExpType.DATE, label: "Fecha de vencimiento" },
                            { value: ExpType.DAY, label: "Día que aplica la promo" },
                            { value: ExpType.HOUR, label: "Horario que aplica la promo" },
                        ]}
                        label={"Tipo de vencimiento"}
                    />
                    <ExpirationInput
                        expType={expType}
                        expirationValue={expirationValue}
                        setExpirationValue={setExpirationValue}
                    />

                    <PromoTargets
                        promoType={promoType}
                        targets={targets}
                        setTargets={setTargets}
                    />

                    <FinalButton handleOnClick={handleOnClick} text={isCreate ? `Crear promoción` : "Guardar cambios"} />
                </Stack>
            </DialogContent>
        </Dialog>
    );

}
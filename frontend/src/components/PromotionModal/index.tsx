import { Dialog, DialogContent, Stack } from "@mui/material";
import { useEffect, useState } from "react";

import { CloseButton, FieldsInput, FinalButton, ModalTitle } from "@/components/CustomModal/Utils.tsx";
import { UploadImage } from "@/components/CustomModal/uploadImage.tsx";
import { ExpirationInput } from "@/components/PromotionModal/ExpInput.tsx";
import { PromoTargets } from "@/components/PromotionModal/PromoItems.tsx";
import { PromoParams } from "@/components/PromotionModal/PromoParams.tsx";
import { GeneralSelector } from "@/components/Selectors/GeneralSelector.tsx";
import { promotionService } from "@/services/PromotionsService.ts";
import { useAccessTokenGetter } from "@/services/TokenContext.tsx";
import { dialogContentStyles, dialogStyles } from "@/styles/styles.ts";
import { ExpType, ItemType, PromoType } from "@/utils/constants/mappings.ts";
import { FormField } from "@/utils/helpers/formValidation.ts";
import { useFormValidation } from "@/utils/hooks/useFormValidation.ts";
import { PromotionModalProps } from "@/utils/interfaces/components/components.ts";
import type { PromotionReq } from "@/utils/interfaces/services";

export const PromotionModal = ({ setOpenModal, open, isCreate, showSnackbar, onSuccess }: PromotionModalProps) => {
  const getToken = useAccessTokenGetter();
  const { fieldErrors, fieldHelperTexts, validateRequiredFields, clearFieldError, resetValidation } =
    useFormValidation();

  const [image, setImage] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [promoType, setPromoType] = useState<PromoType>(PromoType.DISCOUNT);
  const [expType, setExpType] = useState<ExpType>(ExpType.DATE);
  const [params, setParams] = useState<any>({});
  const [targets, setTargets] = useState<{ itemId: string; itemType: ItemType }[]>([]);
  const [expirationValue, setExpirationValue] = useState<any>("");
  const [formTouched, setFormTouched] = useState(false);
  const [formIsValid, setFormIsValid] = useState(true);

  const resetForm = () => {
    setImage(null);
    setName("");
    setDescription("");
    setPreview(null);
    setPromoType(PromoType.DISCOUNT);
    setExpType(ExpType.DATE);
    setParams({});
    setTargets([]);
    setExpirationValue("");
    resetValidation();
  };

  const handleNameChange = (value: string) => {
    setName(value);
    if (!formTouched && isCreate) {
      setFormTouched(true);
      validateRequiredFields(fields);
    } else if (fieldErrors.nombre) {
      clearFieldError("nombre");
    }
  };

  const handleDescriptionChange = (value: string) => {
    setDescription(value);
    if (!formTouched && isCreate) {
      setFormTouched(true);
      validateRequiredFields(fields);
    } else if (fieldErrors.descripción) {
      clearFieldError("descripción");
    }
  };

  const fields: FormField[] = [
    {
      label: "Nombre",
      value: name,
      onChange: handleNameChange,
      multiline: false,
      required: isCreate,
      error: fieldErrors.nombre,
      helperText: fieldHelperTexts.nombre,
    },
    {
      label: "Descripción",
      value: description,
      onChange: handleDescriptionChange,
      multiline: true,
      required: isCreate,
      error: fieldErrors.descripción,
      helperText: fieldHelperTexts.descripción,
    },
  ];

  const defineParams = () => {
    if (promoType === PromoType.NXM) {
      return `${params.N},${params.M}`;
    }

    if (promoType === PromoType.DISCOUNT) {
      return `${params.percentage}%`;
    }

    if (promoType === PromoType.GIFT) {
      return `${params.A.itemId},${params.B.itemId}`;
    }

    if (promoType === PromoType.ORDER_TOTAL_DISCOUNT) {
      return `${params.minAmount},${params.percentage}`;
    }

    return "";
  };

  const defineExpiration = () => {
    if (expType === ExpType.DATE) {
      // expirationValue es un string en formato "yyyy-MM-dd"
      return new Date(expirationValue).toISOString();
    } else if (expType === ExpType.DAY) {
      // expirationValue es un string como "MONDAY", "TUESDAY", etc.
      return expirationValue;
    } else if (expType === ExpType.HOUR) {
      // expirationValue es un objeto con { start: "HH:mm", end: "HH:mm" }
      return `${expirationValue.start},${expirationValue.end}`;
    }
    return "";
  };

  const defineItems = () => {
    if (promoType === PromoType.GIFT) {
      return [{ itemId: Number(params.B.itemId), itemType: params.B.itemType }];
    }

    if (promoType === PromoType.ORDER_TOTAL_DISCOUNT) {
      return []; // <-- este tipo NO tiene items
    }

    return targets.map((t) => ({
      itemId: Number(t.itemId),
      itemType: t.itemType,
    }));
  };

  const handleOnClick = async () => {
    // Validar campos requeridos
    const isValid = validateRequiredFields(fields);

    if (!isValid) {
      showSnackbar("Promoción no válida", "error", "Por favor, verifique los datos e intente nuevamente.");
      return;
    }

    if (!formIsValid) {
      showSnackbar("Promoción no válida", "error", "Por favor, verifique los datos e intente nuevamente.");
      return;
    }

    const body = {
      name,
      description,
      params: defineParams(),
      type: promoType,
      expirationType: expType,
      expirationValue: defineExpiration(),
      items: defineItems(),
      photoUrl: "", // Puede ser vacío o un nombre por defecto
      photo: image || "", // image ya es base64 comprimido
    };

    try {
      const token = await getToken();
      await promotionService.createPromotion(token, body as unknown as PromotionReq);
      showSnackbar("Promoción creada exitosamente", "success", "");
      resetForm();
      setOpenModal(false);
      if (onSuccess) {
        onSuccess();
      }
    } catch (err) {
      console.error("Error creating promotion:", err);
      showSnackbar("No se ha podido crear la promoción", "error", "Por favor, intenta nuevamente más tarde");
    }
  };

  useEffect(() => {
    setParams({});
  }, [promoType]);

  useEffect(() => {
    // Resetear expirationValue según el tipo de expiración
    if (expType === ExpType.DATE) {
      setExpirationValue("");
    } else if (expType === ExpType.DAY) {
      setExpirationValue("");
    } else if (expType === ExpType.HOUR) {
      setExpirationValue({ start: "", end: "" });
    }
  }, [expType]);

  // Activate validation immediately when opening in CREATE mode
  useEffect(() => {
    if (open && isCreate) {
      setFormTouched(true);
      // Trigger initial validation to show red borders
      setTimeout(() => validateRequiredFields(fields), 0);
    }
  }, [open, isCreate]);

  return (
    <Dialog
      open={open}
      onClose={() => {
        resetForm();
        setOpenModal(!open);
      }}
      sx={dialogStyles}
    >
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
              { value: PromoType.ORDER_TOTAL_DISCOUNT, label: "Descuento por monto total" }, // <--- NUEVO
            ]}
            label={"Tipo de promoción"}
          />

          <PromoParams promoType={promoType} params={params} setParams={setParams} setIsValid={setFormIsValid} />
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

          <PromoTargets promoType={promoType} targets={targets} setTargets={setTargets} />

          <FinalButton handleOnClick={handleOnClick} text={isCreate ? `Crear promoción` : "Guardar cambios"} />
        </Stack>
      </DialogContent>
    </Dialog>
  );
};

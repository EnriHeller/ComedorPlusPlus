import { useState } from "react";

import { FormField } from "@/utils/helpers/formValidation.ts";

export const useFormValidation = () => {
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: boolean }>({});
  const [fieldHelperTexts, setFieldHelperTexts] = useState<{ [key: string]: string }>({});

  const validateRequiredFields = (fields: FormField[]): boolean => {
    let hasErrors = false;
    const errors: { [key: string]: boolean } = {};
    const helperTexts: { [key: string]: string } = {};

    fields.forEach((field) => {
      if (field.required && (!field.value || field.value.trim() === "")) {
        errors[field.label.toLowerCase()] = true;
        helperTexts[field.label.toLowerCase()] = "Este campo es obligatorio";
        hasErrors = true;
      } else {
        errors[field.label.toLowerCase()] = false;
        helperTexts[field.label.toLowerCase()] = "";
      }
    });

    setFieldErrors(errors);
    setFieldHelperTexts(helperTexts);

    return !hasErrors;
  };

  const clearFieldError = (fieldLabel: string) => {
    setFieldErrors((prev) => ({ ...prev, [fieldLabel.toLowerCase()]: false }));
    setFieldHelperTexts((prev) => ({ ...prev, [fieldLabel.toLowerCase()]: "" }));
  };

  const resetValidation = () => {
    setFieldErrors({});
    setFieldHelperTexts({});
  };

  return {
    fieldErrors,
    fieldHelperTexts,
    validateRequiredFields,
    clearFieldError,
    resetValidation,
  };
};

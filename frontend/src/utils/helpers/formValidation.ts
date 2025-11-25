export interface FormField {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline: boolean;
  required: boolean;
  error?: boolean;
  helperText?: string;
}

export const validateRequiredFields = (
  fields: FormField[],
  setFieldErrors: (errors: { [key: string]: boolean }) => void,
  setFieldHelperTexts: (helperTexts: { [key: string]: string }) => void,
): boolean => {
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

export const clearFieldErrors = (
  setFieldErrors: (errors: { [key: string]: boolean }) => void,
  setFieldHelperTexts: (helperTexts: { [key: string]: string }) => void,
): void => {
  setFieldErrors({});
  setFieldHelperTexts({});
};

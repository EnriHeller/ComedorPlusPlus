export const getFields = ({ required, name, setName, quantity, setQuantity }: any) => {
  const fields = [
    { label: "Nombre", value: name, onChange: setName, multiline: false, required: required },
    { label: "Cantidad", value: quantity, onChange: setQuantity, multiline: false, required: required },
  ];
  return fields;
};

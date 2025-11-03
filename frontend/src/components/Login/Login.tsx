import { useAppForm } from "@/config/use-app-form";
import { LoginRequestSchema } from "@/models/Login";
import { Props } from "@/utils/interfaces/components/components.ts";

export function Login({ onSubmit, submitError }: Props) {
  const formData = useAppForm({
    defaultValues: {
      email: "",
      password: "",
    },
    validators: {
      onChange: LoginRequestSchema,
    },
    onSubmit: async ({ value }) => onSubmit(value),
  });

  return (
    <>
      <h1>Log In</h1>
      <formData.AppForm>
        <formData.FormContainer extraError={submitError}>
          <formData.AppField name="email" children={(field) => <field.TextField label="Email" />} />
          <formData.AppField name="password" children={(field) => <field.PasswordField label="Password" />} />
        </formData.FormContainer>
      </formData.AppForm>
    </>
  );
}

import { passwordsService } from "@/services/PasswordService";
import { useState } from "react";

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: { preventDefault: () => void; }) => {
    e.preventDefault();

    if (!email) {
      setMessage("Por favor, ingresa tu correo.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await passwordsService.forgotPassword(email);
      const text = await response.text();
      setMessage(text);
    } catch (err) {
      setMessage("Error al conectar con el servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div >
      <h2>Recuperar contraseña</h2>
      <form onSubmit={handleSubmit} >
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Enviando..." : "Enviar enlace"}
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}
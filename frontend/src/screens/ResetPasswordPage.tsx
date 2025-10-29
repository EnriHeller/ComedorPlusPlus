import { passwordsService } from "@/services/PasswordService";
import { useState } from "react";

export function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Obtener token desde la URL
  const params = new URLSearchParams(window.location.search);
  const token = params.get("token");

  const handleSubmit = async (e: { preventDefault: () => void; }) => {
    e.preventDefault();

    if (!token) {
      setMessage("Token no encontrado en la URL.");
      return;
    }

    if (password !== confirm) {
      setMessage("Las contraseñas no coinciden.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await passwordsService.resetPassword(token, password);

      const text = await response.text();
      setMessage(text);
    } catch (err) {
      setMessage("Error al conectar con el servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Restablecer contraseña</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="password"
          placeholder="Nueva contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Confirmar contraseña"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Enviando..." : "Cambiar contraseña"}
        </button>
      </form>

      {message && <p >{message}</p>}
    </div>
  );
}


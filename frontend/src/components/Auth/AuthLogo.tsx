import logoImage from "@/media/pictures/logo.png";
import { AuthLogoProps } from "@/utils/interfaces/components/components.ts";

export function AuthLogo({ isVisible }: AuthLogoProps) {
  return (
    <div
      className="auth-header-logo"
      style={{ display: isVisible ? "flex" : "none", flexDirection: "row", alignItems: "center", gap: "4px" }}
    >
      <img src={logoImage} alt="Comedor Logo" className="auth-logo" />
      <div className="auth-logo-text">Comedor Orientado a lo Rico</div>
    </div>
  );
}

import logoImage from '@/media/pictures/logo.png';

interface AuthLogoProps {
  isVisible: boolean;
}

export function AuthLogo({ isVisible }: AuthLogoProps) {
  return (
    <div 
      className="auth-header-logo"
      style={{ display: isVisible ? 'block' : 'none' }}
    >
      <img 
        src={logoImage} 
        alt="Comedor Logo" 
        className="auth-logo"
      />
      <div className="auth-logo-text">
        Comedor Orientado a lo Rico
      </div>
    </div>
  );
}

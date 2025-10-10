import { AuthLogo } from './AuthLogo';

interface AuthToggleSectionProps {
  title: string;
  buttonText: string;
  isButtonVisible: boolean;
  isLogoVisible: boolean;
  isTitleVisible: boolean;
  onToggle: () => void;
}

export function AuthToggleSection({ 
  title, 
  buttonText, 
  isButtonVisible, 
  isLogoVisible,
  isTitleVisible,
  onToggle 
}: AuthToggleSectionProps) {
  return (
    <div className="auth-toggle-container">
      <AuthLogo isVisible={isLogoVisible} />
      

      <div className="auth-info">

        <div 
          className="auth-title-container"
          style={{ display: isTitleVisible ? 'block' : 'none' }}
        >
          {title}
        </div>

        <button 
            className="toggle-button" 
            onClick={onToggle}
            style={{ display: isButtonVisible ? 'block' : 'none' }}
        >
        
            {buttonText}
        </button>

      </div>


    </div>
  );
}

import {ErrorMessageProps} from "@/utils/interfaces/components/components.ts";

export function ErrorMessage({ message }: ErrorMessageProps) {
  if (!message) return null;
  
  return (
    <div className="error-message">
      {message}
    </div>
  );
}

import { SvgIcon } from "@mui/material";
import {CustomIconProps} from "@/utils/interfaces/components/icons.ts";

export default function X(props: CustomIconProps) {
  return (
    <SvgIcon {...props}>
      <svg fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M6 18L18 6M6 6L18 18"
          stroke={props.customColor || "currentColor"}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      </svg>
    </SvgIcon>
  );
}

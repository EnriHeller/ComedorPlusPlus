import {SvgIcon} from "@mui/material";
import {CustomIconProps} from "@/utils/interfaces/components/icons.ts";

export default function Dots(props: CustomIconProps) {
    return(
        <SvgIcon>
            <svg className="w-6 h-6 text-gray-800 dark:text-white"
                 aria-hidden="true"
                 xmlns="http://www.w3.org/2000/svg"
                 width="24"
                 height="24"
                 fill="none"
                 viewBox="0 0 24 24">
                <path
                    stroke={props.customColor || "currentColor"}
                    strokeLinecap="round"
                    strokeWidth="4" d="M6 12h.01m6 0h.01m5.99 0h.01"/>
            </svg>
        </SvgIcon>
    )
}
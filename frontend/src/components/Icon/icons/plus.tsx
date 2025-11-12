import {SvgIcon} from "@mui/material";
import {CustomIconProps} from "@/utils/interfaces/components/icons.ts";

export default function Plus(props: CustomIconProps) {
    return(
        <SvgIcon>
            <svg className="w-${props.size} h-${props.size} text-gray-800 dark:text-white"
                 aria-hidden="true"
                 xmlns="http://www.w3.org/2000/svg"
                 width="24"
                 height="24"
                 fill="none"
                 viewBox="0 0 24 24">
                <path stroke={props.customColor || "currentColor"}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 12h14m-7 7V5"/>
            </svg>
        </SvgIcon>
    )
}
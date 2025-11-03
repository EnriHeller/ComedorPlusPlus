import {SvgIcon} from "@mui/material";
import {CustomIconProps} from "@/utils/interfaces/components/icons.ts";

export default function Minus (props: CustomIconProps) {
    return (
        <SvgIcon>
            <svg
                className="w-[24px] h-[24px] text-gray-800 dark:text-white"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24" height="24" fill="none"
                viewBox="0 0 24 24">
                <path stroke={props.customColor || "currentColor"}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 12h14"
                />
            </svg>
        </SvgIcon>
    );
}
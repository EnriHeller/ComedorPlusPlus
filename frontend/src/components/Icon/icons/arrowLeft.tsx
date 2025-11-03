import {SvgIcon} from "@mui/material";
import {CustomIconProps} from "@/utils/interfaces/components/icons.ts";

export default function ArrowLeft(props: CustomIconProps) {
    return(
        <SvgIcon>
            <svg
                className="w-6 h-6
                text-gray-800
                dark:text-white"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none" viewBox="0 0 24 24">
                <path stroke={props.customColor || "currentColor"} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                      d="m15 19-7-7 7-7"/>
            </svg>
        </SvgIcon>
    )
}
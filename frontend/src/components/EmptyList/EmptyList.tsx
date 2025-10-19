import {Box, Typography} from "@mui/material";
import { FC } from "react";
import {EmptyListProps} from "@/utils/interfaces/components/EmptyListProps.ts";
import Icon from "@/components/Icon/Icon.tsx";

const EmptyList: FC<EmptyListProps> = ({
  iconName,
  title,
  description, customColor
}) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "70vh",
        gap: "1.5rem",
        width: "100%",
      }}
    >
      <Icon customColor={customColor || '#C0C0C0'} name={iconName} size={90} />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "0.5rem",
          width: "29.68rem",
        }}
      >
        <Typography variant="emptyTitleWSPreLine">{title}</Typography>
        {description && <Typography variant="emptyDescriptionWSPreLine">{description}</Typography>}

      </Box>
    </Box>
  );
};

export default EmptyList;

import { Box, Typography } from "@mui/material";
import { FC } from "react";

import Icon from "@/components/Icon/Icon.tsx";
import { EmptyListProps } from "@/utils/interfaces/components/components.ts";

const EmptyList: FC<EmptyListProps> = ({ iconName, title, description, customColor }) => {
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
      <Icon customColor={customColor || "#C0C0C0"} name={iconName} size={90} />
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
        <Typography
          sx={{
            whiteSpace: "pre-line",
            fontWeight: 700,
            lineHeight: "2rem",
            letterSpacing: "0.0125rem",
            textAlign: "center",
            fontSize: "1.125rem",
            fontFamily: "var(--font-family)",
          }}
        >
          {title}
        </Typography>
        {description && (
          <Typography
            sx={{ whiteSpace: "pre-line", lineHeight: "1.375rem", fontSize: "1rem", fontFamily: "var(--font-family)" }}
          >
            {description}
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default EmptyList;

import { Stack } from "@mui/material";

import CustomIconButton from "@/components/CustomIconButton/CustomIconButton.tsx";
import { IconName } from "@/components/Icon/Icon.tsx";

interface MobileAsideProps {
  onOpen: () => void;
}

const MobileAside = ({ onOpen }: MobileAsideProps) => {
  return (
    <Stack position="fixed" top="1.25rem" left="1rem" zIndex={1300}>
      <CustomIconButton iconName={"ThreeLines" as IconName} onClick={onOpen} iconColor={"var(--color-cream)"} />
    </Stack>
  );
};

export default MobileAside;

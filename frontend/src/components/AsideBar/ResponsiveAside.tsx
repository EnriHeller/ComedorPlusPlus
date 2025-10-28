import { Drawer, useMediaQuery, useTheme } from "@mui/material";
import { useEffect, useState } from "react";

import AsideBar from "./AsideBar.tsx";
import MobileAside from "./MobileAside.tsx";

const ResponsiveAside = () => {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    if (!isMobile) {
      setOpen(false);
    }
  }, [isMobile]);

  return (
    <>
      {isMobile && <MobileAside onOpen={() => setOpen(!open)} />}

      {!isMobile && <AsideBar />}

      <Drawer anchor="left" open={open} onClose={() => setOpen(!open)}>
        <AsideBar mobile />
      </Drawer>
    </>
  );
};

export default ResponsiveAside;

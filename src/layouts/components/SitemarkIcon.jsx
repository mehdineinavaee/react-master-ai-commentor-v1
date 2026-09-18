import { Box } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { Link } from "react-router-dom";

import darkLogo from "../../assets/images/Master-It.png";
import lightLogo from "../../assets/images/Master-It.png";

const SitemarkIcon = ({ width = 100, link = false }) => {
  const theme = useTheme();
  const mode = theme.palette.mode;

  const logo = (
    <Box
      component="img"
      src={mode === "light" ? darkLogo : lightLogo}
      alt="Master it Logo"
      sx={{
        width,
        display: "block",
        transition: "transform 0.2s ease",

        "&:hover": {
          transform: "scale(1.05)",
        },
      }}
    />
  );

  if (link) {
    return (
      <Link
        to="/"
        aria-label="صفحه اصلی"
        style={{
          display: "inline-flex",
        }}
      >
        {logo}
      </Link>
    );
  }

  return logo;
};

export default SitemarkIcon;

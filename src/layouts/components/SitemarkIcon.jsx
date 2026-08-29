import { Link } from "react-router-dom";
import { Box } from "@mui/material";
import { useTheme } from "@mui/material/styles";

import darkLogo from "../../assets/images/Master-It.png";
import lightLogo from "../../assets/images/Master-It.png";

const SitemarkIcon = ({ width = 100 }) => {
  const theme = useTheme();
  const mode = theme.palette.mode;

  return (
    <Link to="/">
      <Box
        component="img"
        src={mode === "light" ? darkLogo : lightLogo}
        alt="Master it Logo"
        sx={{
          width,
          transition: "transform 0.2s ease",
          "&:hover": {
            transform: "scale(1.05)",
          },
        }}
      />
    </Link>
  );
};

export default SitemarkIcon;
import { Link } from "react-router-dom";
import { Typography } from "@mui/material";

const Copyright = () => {
  return (
    <Typography variant="body2" sx={{ color: "text.secondary", mt: 1 }}>
      {new Date().getFullYear()}&nbsp;
      {"© کلیه حقوق سایت محفوظ و متعلق به "}
      <Link
        to="/"
        sx={{
          color: "text.secondary",
        }}
      >
        Master it
      </Link>
      &nbsp;
      {"است"}
    </Typography>
  );
};

export default Copyright;

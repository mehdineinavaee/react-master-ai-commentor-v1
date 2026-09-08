import { Button, useTheme } from "@mui/material";

import { ArrowBack } from "@mui/icons-material";

const AuthButton = ({
  children,

  onClick,

  loading = false,

  disabled = false,

  type = "button",

  endIcon = <ArrowBack />,

  fullWidth = true,

  size = "large",

  sx = {},
}) => {
  const theme = useTheme();

  return (
    <Button
      type={type}
      variant="contained"
      fullWidth={fullWidth}
      size={size}
      loading={loading}
      loadingPosition="start"
      disabled={disabled || loading}
      onClick={onClick}
      endIcon={loading ? null : endIcon}
      sx={{
        minHeight: 54,

        mt: 0.5,

        borderRadius: 3,

        fontSize: "1rem",

        fontWeight: 800,

        background: theme.palette.primary.main,

        color: theme.palette.primary.contrastText,

        boxShadow: `0 10px 25px ${theme.palette.primary.main}35`,

        transition: "transform 0.2s ease, box-shadow 0.2s ease",

        "&:hover": {
          transform: "translateY(-2px)",

          boxShadow: `0 14px 30px ${theme.palette.primary.main}45`,
        },

        "&:active": {
          transform: "translateY(0)",
        },

        "&.Mui-disabled": {
          boxShadow: "none",
        },

        ...sx,
      }}
    >
      {children}
    </Button>
  );
};

export default AuthButton;

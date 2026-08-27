const formBoxStyle = (theme) => ({
  width: {
    xs: "90%",
    sm: "70%",
    md: "50%",
    lg: "35%",
    xl: "35%",
  },
  maxWidth: "sm",
  padding: "50px",
  boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
  background:
    theme.palette.mode === "light"
      ? "rgba(255, 255, 255, 0.2)"
      : "rgba(0, 0, 0, 0.8)",
  backdropFilter: theme.palette.mode === "light" ? "blur(5px)" : "blur(3px)",
  border:
    theme.palette.mode === "light"
      ? "1px solid rgba(0, 0, 0, 0.2)"
      : "1px solid rgba(255, 255, 255, 0.8)",
});

export default formBoxStyle;

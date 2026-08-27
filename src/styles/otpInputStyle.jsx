const otpInputStyle = {
  textFieldsProps: {
    placeholder: "_",
    variant: "outlined",
    sx: {
      width: { xs: 50 },
      height: { xs: 50 },
      mx: 0.5,
      textAlign: "center",
      "& input": {
        textAlign: "center",
        padding: "10px",
      },
    },
  },
  style: {
    direction: "ltr",
    display: "flex",
    justifyContent: "center",
    gap: "1px",
    flexWrap: "wrap",
  },
};

export default otpInputStyle;

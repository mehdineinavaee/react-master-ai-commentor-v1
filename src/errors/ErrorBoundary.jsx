import React from "react";
import { Box, Typography, useTheme, Button } from "@mui/material";

const boxStyle = {
  position: "absolute",
  top: "60%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "100%",
};

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error) {
    console.error("App Error:", error);

    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error Info:", errorInfo);
  }

  copyErrorToClipboard = () => {
    const { error } = this.state;

    const text = `
      "پیام خطا":
      ${error?.message || "خطای نامشخص"}

      "آدرس صفحه":
      ${window.location.href}

      "مشخصات مرورگر":
      ${navigator.userAgent}
    `;

    navigator.clipboard
      .writeText(text)
      .then(() => {
        alert("جزئیات خطا کپی شد، لطفاً برای پشتیبانی ارسال کنید");
      })
      .catch((clipboardError) => {
        console.error("Clipboard Error:", clipboardError);
      });
  };

  render() {
    if (this.state.hasError) {
      const { errorMessage, theme } = this.props;
      const { error } = this.state;

      return (
        <Box
          sx={{
            height: "100vh",
            background: theme.gradient.page,
          }}
        >
          <Box sx={boxStyle}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box
                sx={{
                  textAlign: "center",
                  margin: "auto auto 30px auto",
                }}
              >
                {/* پیام اصلی */}
                <Typography
                  variant="h3"
                  color="primary"
                  fontWeight="bold"
                  sx={{
                    mb: "10px",
                  }}
                >
                  {errorMessage}
                </Typography>

                {/* خطای Runtime */}
                {error && (
                  <Typography
                    variant="body2"
                    color="error"
                    sx={{
                      direction: "ltr",
                      mb: 2,
                    }}
                  >
                    {error.message || "خطای زمان اجرا نامشخص"}
                  </Typography>
                )}

                <Button variant="outlined" onClick={this.copyErrorToClipboard}>
                  📋 کپی خطا
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      );
    }

    return this.props.children;
  }
}

const ErrorBoundaryWrapper = ({ children }) => {
  const theme = useTheme();

  return (
    <ErrorBoundary
      errorMessage="مشکلی پیش آمده است، لطفاً صفحه را رفرش کنید"
      theme={theme}
    >
      {children}
    </ErrorBoundary>
  );
};

export default ErrorBoundaryWrapper;

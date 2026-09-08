import { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import useServices from "../../utils/useServices";

import AuthContext from "../../context/AuthContext";
import { useSnackbarContext } from "../../context/SnackbarContext";

import { persian2english } from "../../components/ConvertDigits";

import AuthLayout from "../../layouts/auth/AuthLayout";
import AuthHeader from "../../layouts/auth/AuthHeader";
import AuthButton from "../../layouts/auth/AuthButton";

import { Box, Grid, Typography, CircularProgress } from "@mui/material";

import { VerifiedUser } from "@mui/icons-material";

import { MuiOtpInput } from "mui-one-time-password-input";
import otpInputStyle from "../../styles/otpInputStyle";

const ActiveAccount = () => {
  const { username } = useParams();

  const { postMethod } = useServices();

  const {
    accessTokenKey,
    refreshTokenKey,
    isSendingCode,
    setAccessToken,
    setRefreshToken,
    newActiveCode,
    seconds,
  } = useContext(AuthContext);

  const { handleOpenSnackbar } = useSnackbarContext();

  const [loadingActiveButton, setLoadingActiveButton] = useState(true);
  const [activeCode, setActiveCode] = useState("");

  /*
  |--------------------------------------------------------------------------
  | OTP
  |--------------------------------------------------------------------------
  */

  const preventLetters = (value) => {
    return /^[0-9]*$/.test(value);
  };

  const handleActiveCodeChange = (newValue) => {
    if (preventLetters(newValue)) {
      setActiveCode(persian2english(newValue));
      return;
    }

    handleOpenSnackbar({
      severity: "error",
      message: "کد فعال سازی وارد شده اشتباه است",
    });
  };

  /*
  |--------------------------------------------------------------------------
  | Verify Account
  |--------------------------------------------------------------------------
  */

  const handleVerify = async () => {
    setLoadingActiveButton(false);

    try {
      const obj = {
        username,
        active_code: activeCode,
      };

      const response = await postMethod("/account/active", obj);

      const data = await response?.data;

      if (data?.status === 200) {
        setAccessToken(data.access_token);
        setRefreshToken(data.refresh_token);

        localStorage.setItem(accessTokenKey, data.access_token);

        localStorage.setItem(refreshTokenKey, data.refresh_token);

        return;
      }
    } catch (ex) {
      if (ex.response?.data?.errors?.popup) {
        handleOpenSnackbar({
          severity: "error",
          message: ex.response.data.errors.popup[0],
        });
      }
    } finally {
      setLoadingActiveButton(true);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Input Style
  |--------------------------------------------------------------------------
  */

  const otpContainerSx = {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    direction: "ltr",
  };

  return (
    <AuthLayout>
      {/* =================================================
        HEADER
      ================================================= */}

      <AuthHeader
        icon={<VerifiedUser sx={{ fontSize: 34 }} />}
        title="فعال سازی حساب کاربری"
      />

      {/* =================================================
        FORM
      ================================================= */}

      <Box
        sx={{
          px: {
            xs: 3,
            sm: 5,
          },

          py: {
            xs: 3,
            sm: 4,
          },
        }}
      >
        <Grid container spacing={2.2}>
          {/* =================================================
            TIMER
          ================================================= */}

          <Grid size={{ xs: 12 }}>
            <Box
              sx={{
                textAlign: "center",
                mb: 1,
              }}
            >
              <Typography variant="body1" color="text.secondary">
                زمان باقیمانده:{" "}
                <Typography
                  component="span"
                  fontWeight={800}
                  color="text.primary"
                >
                  {seconds}
                </Typography>{" "}
                ثانیه
              </Typography>

              <Typography
                component="button"
                variant="body2"
                onClick={() => newActiveCode(username)}
                disabled={isSendingCode}
                sx={{
                  display: "block",
                  mx: "auto",
                  mt: 1,

                  border: 0,
                  background: "transparent",

                  cursor: isSendingCode ? "default" : "pointer",

                  fontWeight: 800,
                  fontFamily: "inherit",

                  color: "primary.main",

                  transition: "opacity 0.2s ease",

                  "&:hover": {
                    opacity: isSendingCode ? 1 : 0.75,
                  },

                  "&:disabled": {
                    color: "primary.main",
                    opacity: 0.7,
                  },
                }}
              >
                {isSendingCode ? (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 1,
                    }}
                  >
                    <CircularProgress size={16} thickness={5} color="inherit" />
                    در حال ارسال...
                  </Box>
                ) : (
                  "ارسال مجدد کد فعال‌سازی"
                )}
              </Typography>
            </Box>
          </Grid>

          {/* =================================================
            OTP
          ================================================= */}

          <Grid size={{ xs: 12 }}>
            <Box sx={otpContainerSx}>
              <MuiOtpInput
                length={4}
                value={activeCode}
                onChange={handleActiveCodeChange}
                TextFieldsProps={otpInputStyle.textFieldsProps}
                style={{
                  ...otpInputStyle.style,
                  width: "100%",
                }}
                autoFocus
              />
            </Box>
          </Grid>

          {/* =================================================
            BUTTON
          ================================================= */}

          <Grid size={{ xs: 12 }}>
            <AuthButton
              loading={!loadingActiveButton}
              disabled={!username || activeCode.length < 4}
              onClick={handleVerify}
            >
              فعال‌سازی
            </AuthButton>
          </Grid>
        </Grid>
      </Box>
    </AuthLayout>
  );
};

export default ActiveAccount;

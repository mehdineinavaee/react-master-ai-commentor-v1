import { useContext, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import useServices from "../../utils/useServices";

import AuthContext from "../../context/AuthContext";
import { useSnackbarContext } from "../../context/SnackbarContext";

import { persian2english } from "../../components/ConvertDigits";
import { handleValidationErrors } from "../../errors/HandleValidationErrors";

import AuthLayout from "../../layouts/auth/AuthLayout";
import AuthHeader from "../../layouts/auth/AuthHeader";
import PasswordInput from "../../layouts/auth/PasswordInput";
import AuthButton from "../../layouts/auth/AuthButton";

import { Box, Grid, Typography, CircularProgress } from "@mui/material";

import { LockReset } from "@mui/icons-material";

import CustomWidthTooltip from "../../styles/customWidthTooltip";
import PasswordRules from "../../components/PasswordRules";

import { MuiOtpInput } from "mui-one-time-password-input";
import otpInputStyle from "../../styles/otpInputStyle";

const TemporaryCode = () => {
  const { username } = useParams();

  const navigate = useNavigate();

  const { postMethod } = useServices();

  const { isSendingCode, newTemporaryCode, seconds } = useContext(AuthContext);

  const { handleOpenSnackbar } = useSnackbarContext();

  /*
  |--------------------------------------------------------------------------
  | State
  |--------------------------------------------------------------------------
  */

  const [loadingUpdateButton, setLoadingUpdateButton] = useState(true);

  const [temporaryCode, setTemporaryCode] = useState("");

  const [newPassword, setNewPassword] = useState("");

  const [newPasswordError, setNewPasswordError] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");

  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const [tooltipOpen, setTooltipOpen] = useState(false);

  /*
  |--------------------------------------------------------------------------
  | OTP
  |--------------------------------------------------------------------------
  */

  const preventLetters = (value) => {
    return /^[0-9]*$/.test(value);
  };

  const handleTemporaryCodeChange = (newValue) => {
    if (preventLetters(newValue)) {
      setTemporaryCode(persian2english(newValue));

      return;
    }

    handleOpenSnackbar({
      severity: "error",
      message: "رمز موقت وارد شده اشتباه است",
    });
  };

  /*
  |--------------------------------------------------------------------------
  | New Password
  |--------------------------------------------------------------------------
  */

  const handleNewPasswordChange = (event) => {
    const currentValue = event.target.value;

    const convertedValue = persian2english(currentValue);

    setNewPassword(convertedValue);

    if (currentValue?.length === 0) {
      setNewPasswordError("تکمیل گزینه رمز جدید الزامی است");
    } else {
      setNewPasswordError("");
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Confirm Password
  |--------------------------------------------------------------------------
  */

  const handleConfirmPasswordChange = (event) => {
    const currentValue = event.target.value;

    const convertedValue = persian2english(currentValue);

    setConfirmPassword(convertedValue);

    if (currentValue?.length === 0) {
      setConfirmPasswordError("تکمیل گزینه تکرار رمز جدید الزامی است");
    } else {
      setConfirmPasswordError("");
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Password Tooltip
  |--------------------------------------------------------------------------
  */

  const handleFocus = () => {
    setTooltipOpen(true);
  };

  const handleBlur = () => {
    setTooltipOpen(false);
  };

  /*
  |--------------------------------------------------------------------------
  | Update Password
  |--------------------------------------------------------------------------
  */

  const handleUpdate = async () => {
    setLoadingUpdateButton(false);

    try {
      const obj = {
        username,
        temporary_code: temporaryCode,
        new_password: newPassword,
        confirm_password: confirmPassword,
      };

      const response = await postMethod("/password/recovery", obj);

      const data = await response?.data;

      if (data?.status === 200) {
        handleOpenSnackbar({
          message: data.message,
        });

        navigate("/login");

        return;
      }
    } catch (ex) {
      if (ex.response?.status === 404) {
        handleOpenSnackbar({
          severity: "error",
          message: user_deleted,
        });
      }

      if (ex.response?.status === 422) {
        const errors = ex.response.data.errors;

        const errorMapping = {
          new_password: setNewPasswordError,

          confirm_password: setConfirmPasswordError,
        };

        handleValidationErrors(errors, errorMapping);
      }

      if (ex.response?.data?.errors?.popup) {
        handleOpenSnackbar({
          severity: "error",
          message: ex.response.data.errors.popup[0],
        });
      }
    } finally {
      setLoadingUpdateButton(true);
    }
  };

  return (
    <AuthLayout>
      {/* =================================================
        HEADER
      ================================================= */}

      <AuthHeader
        icon={<LockReset sx={{ fontSize: 34 }} />}
        title="بازیابی و تغییر رمز عبور"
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
                onClick={() => newTemporaryCode(username)}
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
                  "ارسال مجدد رمز موقت"
                )}
              </Typography>
            </Box>
          </Grid>

          {/* =================================================
            TEMPORARY CODE
          ================================================= */}

          <Grid size={{ xs: 12 }}>
            <MuiOtpInput
              length={4}
              value={temporaryCode}
              onChange={handleTemporaryCodeChange}
              TextFieldsProps={otpInputStyle.textFieldsProps}
              style={{
                ...otpInputStyle.style,
                width: "100%",
              }}
              autoFocus
            />
          </Grid>

          {/* =================================================
            NEW PASSWORD
          ================================================= */}

          <Grid size={{ xs: 12 }}>
            <CustomWidthTooltip
              title={<PasswordRules />}
              open={tooltipOpen}
              placement="top-end"
            >
              <PasswordInput
                id="newPassword"
                label="رمز جدید"
                value={newPassword}
                error={newPasswordError}
                onChange={handleNewPasswordChange}
                autoComplete="new-password"
                onFocus={handleFocus}
                onBlur={handleBlur}
              />
            </CustomWidthTooltip>
          </Grid>

          {/* =================================================
            CONFIRM PASSWORD
          ================================================= */}

          <Grid size={{ xs: 12 }}>
            <PasswordInput
              id="confirmPassword"
              label="تکرار رمز جدید"
              value={confirmPassword}
              error={confirmPasswordError}
              onChange={handleConfirmPasswordChange}
              autoComplete="new-password"
            />
          </Grid>

          {/* =================================================
            BUTTON
          ================================================= */}

          <Grid size={{ xs: 12 }}>
            <AuthButton
              loading={!loadingUpdateButton}
              disabled={
                !username ||
                temporaryCode.length < 4 ||
                !newPassword ||
                !confirmPassword
              }
              onClick={handleUpdate}
            >
              تغییر رمز عبور
            </AuthButton>
          </Grid>
        </Grid>
      </Box>
    </AuthLayout>
  );
};

export default TemporaryCode;

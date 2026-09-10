import { useState } from "react";

import { useSnackbarContext } from "../../context/SnackbarContext";

import useServices from "../../utils/useServices";
import { persian2english } from "../../components/ConvertDigits";
import { handleValidationErrors } from "../../errors/HandleValidationErrors";
import CustomWidthTooltip from "../../styles/customWidthTooltip";
import PasswordRules from "../../components/PasswordRules";

import AuthLayout from "../../layouts/auth/AuthLayout";
import AuthHeader from "../../layouts/auth/AuthHeader";
import PasswordInput from "../../layouts/auth/PasswordInput";
import AuthButton from "../../layouts/auth/AuthButton";

import { Box, Grid, Stack, Typography, useTheme } from "@mui/material";

import { LockOutlined } from "@mui/icons-material";

const ChangePassword = () => {
  const { postMethod } = useServices();
  const { handleOpenSnackbar } = useSnackbarContext();

  const theme = useTheme();

  // =========================================================
  // STATE
  // =========================================================

  const [loading, setLoading] = useState(true);

  const [currentPassword, setCurrentPassword] = useState("");
  const [currentPasswordError, setCurrentPasswordError] = useState("");

  const [newPassword, setNewPassword] = useState("");
  const [newPasswordError, setNewPasswordError] = useState("");

  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const [tooltipOpen, setTooltipOpen] = useState(false);

  // =========================================================
  // CURRENT PASSWORD
  // =========================================================

  const handleCurrentPasswordChange = (event) => {
    const currentValue = event.target.value;
    const value = persian2english(currentValue);

    setCurrentPassword(value);

    if (value.length === 0) {
      setCurrentPasswordError("تکمیل گزینه رمز فعلی الزامی است");
    } else {
      setCurrentPasswordError("");
    }
  };

  // =========================================================
  // NEW PASSWORD
  // =========================================================

  const handleNewPasswordChange = (event) => {
    const currentValue = event.target.value;
    const value = persian2english(currentValue);

    setNewPassword(value);

    if (value.length === 0) {
      setNewPasswordError("تکمیل گزینه رمز جدید الزامی است");
    } else {
      setNewPasswordError("");
    }
  };

  // =========================================================
  // CONFIRM PASSWORD
  // =========================================================

  const handleConfirmPasswordChange = (event) => {
    const currentValue = event.target.value;
    const value = persian2english(currentValue);

    setConfirmPassword(value);

    if (value.length === 0) {
      setConfirmPasswordError("تکمیل گزینه تکرار رمز جدید الزامی است");
    } else {
      setConfirmPasswordError("");
    }
  };

  // =========================================================
  // PASSWORD RULES TOOLTIP
  // =========================================================

  const handlePasswordFocus = () => {
    setTooltipOpen(true);
  };

  const handlePasswordBlur = () => {
    setTooltipOpen(false);
  };

  // =========================================================
  // CHANGE PASSWORD
  // =========================================================

  const handleChangePassword = async () => {
    setLoading(false);

    try {
      const obj = {
        current_password: currentPassword,
        new_password: newPassword,
        confirm_password: confirmPassword,
      };

      const response = await postMethod("/password/reset", obj);

      if (response) {
        handleOpenSnackbar({
          severity: "success",
          message: "رمز عبور با موفقیت تغییر کرد",
        });
      }
    } catch (ex) {
      if (ex.response?.status === 422) {
        const errors = ex.response.data.errors;

        const errorMapping = {
          current_password: setCurrentPasswordError,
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
      setLoading(true);
    }
  };

  return (
    <AuthLayout>
      {/* =================================================
        HEADER
      ================================================= */}

      <AuthHeader
        icon={<LockOutlined sx={{ fontSize: 34 }} />}
        title="تغییر رمز عبور"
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
            CURRENT PASSWORD
          ================================================= */}

          <Grid size={{ xs: 12 }}>
            <Box sx={{ width: "100%" }}>
              <PasswordInput
                id="currentPassword"
                label="رمز فعلی"
                value={currentPassword}
                error={currentPasswordError}
                onChange={handleCurrentPasswordChange}
                autoComplete="current-password"
              />
            </Box>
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
              <Box sx={{ width: "100%" }}>
                <PasswordInput
                  id="newPassword"
                  label="رمز جدید"
                  value={newPassword}
                  error={newPasswordError}
                  onChange={handleNewPasswordChange}
                  autoComplete="new-password"
                  onFocus={handlePasswordFocus}
                  onBlur={handlePasswordBlur}
                />
              </Box>
            </CustomWidthTooltip>
          </Grid>

          {/* =================================================
            CONFIRM PASSWORD
          ================================================= */}

          <Grid size={{ xs: 12 }}>
            <Box sx={{ width: "100%" }}>
              <PasswordInput
                id="confirmPassword"
                label="تکرار رمز جدید"
                value={confirmPassword}
                error={confirmPasswordError}
                onChange={handleConfirmPasswordChange}
                autoComplete="new-password"
              />
            </Box>
          </Grid>

          {/* =================================================
            CHANGE PASSWORD BUTTON
          ================================================= */}

          <Grid size={{ xs: 12 }}>
            <AuthButton
              loading={!loading}
              disabled={!currentPassword || !newPassword || !confirmPassword}
              onClick={handleChangePassword}
            >
              تغییر رمز عبور
            </AuthButton>
          </Grid>
        </Grid>

        {/* =================================================
          FOOTER
        ================================================= */}

        <Box
          sx={{
            width: "100%",

            display: "flex",

            justifyContent: "center",
          }}
        >
          <Stack
            direction="row"
            spacing={0.7}
            sx={{
              mt: 3,

              alignItems: "center",

              justifyContent: "center",
            }}
          >
            <Typography variant="body2" color="text.secondary">
              رمز عبور خود را به خاطر دارید؟
            </Typography>

            <Typography
              component="span"
              variant="body2"
              fontWeight={800}
              onClick={() => window.history.back()}
              sx={{
                cursor: "pointer",

                color: "primary.main",

                transition: "opacity 0.2s ease",

                "&:hover": {
                  opacity: 0.75,
                },
              }}
            >
              بازگشت
            </Typography>
          </Stack>
        </Box>
      </Box>
    </AuthLayout>
  );
};

export default ChangePassword;

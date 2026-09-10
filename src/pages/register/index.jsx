import { useContext, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import AuthContext from "../../context/AuthContext";
import { useSnackbarContext } from "../../context/SnackbarContext";

import useRegister from "../../hooks/useRegister";
import { handleValidationErrors } from "../../errors/HandleValidationErrors";

import AuthLayout from "../../layouts/auth/AuthLayout";
import AuthHeader from "../../layouts/auth/AuthHeader";
import PasswordInput from "../../layouts/auth/PasswordInput";
import AuthButton from "../../layouts/auth/AuthButton";

import {
  Box,
  Checkbox,
  FormControl,
  FormHelperText,
  Grid,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";

import { AppRegistration, PhoneAndroid } from "@mui/icons-material";

import CustomWidthTooltip from "../../styles/customWidthTooltip";
import PasswordRules from "../../components/PasswordRules";

const Register = () => {
  const { register } = useContext(AuthContext);

  const navigate = useNavigate();
  const theme = useTheme();

  const { handleOpenSnackbar } = useSnackbarContext();

  const [privacy, setPrivacy] = useState(false);
  const [loadingRegisterButton, setLoadingRegisterButton] = useState(true);

  const {
    username,
    password,
    confirmPassword,
    tooltipOpen,

    usernameError,
    passwordError,
    confirmPasswordError,

    setUsernameError,
    setPasswordError,
    setConfirmPasswordError,

    handleUsernameChange,
    handlePasswordChange,
    handleConfirmPasswordChange,
    handleFocus,
    handleBlur,
  } = useRegister();

  const handleRegister = async () => {
    setLoadingRegisterButton(false);

    try {
      await register(username, password, confirmPassword);
    } catch (ex) {
      if (ex.response?.status === 422) {
        const errors = ex.response.data.errors;

        const errorMapping = {
          username: setUsernameError,
          password: setPasswordError,
          password_confirmation: setConfirmPasswordError,
        };

        handleValidationErrors(errors, errorMapping);
      }

      if (ex.response?.data?.errors?.popup) {
        handleOpenSnackbar({
          severity: "error",
          message: ex.response.data.errors.popup[0],
        });
      }
    }

    setLoadingRegisterButton(true);
  };

  const inputSx = {
    borderRadius: 3,

    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: "divider",
      transition: "all 0.2s ease",
    },

    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: "primary.main",
    },

    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderWidth: "2px",
    },

    "& .MuiInputBase-input": {
      py: 1.7,
    },
  };

  return (
    <AuthLayout>
      {/* =============================================
        HEADER
      ============================================= */}

      <AuthHeader
        icon={<AppRegistration sx={{ fontSize: 34 }} />}
        title="ایجاد حساب کاربری"
      />

      {/* =============================================
        FORM
      ============================================= */}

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
          {/* MOBILE */}

          <Grid size={{ xs: 12 }}>
            <FormControl
              fullWidth
              variant="outlined"
              error={Boolean(usernameError)}
              required
            >
              <InputLabel htmlFor="username">شماره موبایل</InputLabel>

              <OutlinedInput
                id="username"
                type="tel"
                onChange={handleUsernameChange}
                label="شماره موبایل"
                autoComplete="tel"
                placeholder="9999999999"
                inputProps={{
                  maxLength: 10,
                  inputMode: "numeric",
                  style: {
                    direction: "ltr",
                    textAlign: "center",
                  },
                }}
                sx={inputSx}
                startAdornment={
                  <InputAdornment position="end">
                    <PhoneAndroid
                      sx={{
                        color: "text.secondary",
                        fontSize: 21,
                      }}
                    />
                  </InputAdornment>
                }
                endAdornment={
                  <InputAdornment position="start">
                    <Typography
                      variant="body2"
                      fontWeight={700}
                      sx={{
                        direction: "rtl",
                        color: "primary.main",
                        pl: 1,
                      }}
                    >
                      +98
                    </Typography>
                  </InputAdornment>
                }
              />

              {usernameError && (
                <FormHelperText>{usernameError}</FormHelperText>
              )}
            </FormControl>
          </Grid>

          {/* PASSWORD */}

          <Grid size={{ xs: 12 }}>
            <CustomWidthTooltip
              title={<PasswordRules />}
              open={tooltipOpen}
              placement="top-end"
            >
              <Box sx={{ width: "100%" }}>
                <PasswordInput
                  id="password"
                  label="رمز عبور"
                  value={password}
                  error={passwordError}
                  onChange={handlePasswordChange}
                  autoComplete="new-password"
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </Box>
            </CustomWidthTooltip>
          </Grid>

          {/* CONFIRM PASSWORD */}

          <Grid size={{ xs: 12 }}>
            <Box sx={{ width: "100%" }}>
              <PasswordInput
                id="confirmPassword"
                label="تکرار رمز عبور"
                value={confirmPassword}
                error={confirmPasswordError}
                onChange={handleConfirmPasswordChange}
                autoComplete="new-password"
              />
            </Box>
          </Grid>

          {/* PRIVACY */}

          <Grid size={{ xs: 12 }}>
            <Box
              sx={{
                p: 1.5,

                borderRadius: 3,

                border: "1px solid",

                borderColor: privacy ? "primary.main" : "divider",

                backgroundColor: "action.hover",

                boxSizing: "border-box",

                transition: "border-color 0.2s ease",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  width: "100%",
                  direction: "rtl",
                }}
              >
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    flex: 1,
                    direction: "ltr",
                    textAlign: "left",
                    lineHeight: 1.8,
                  }}
                >
                  <Link
                    to="/privacy"
                    style={{
                      color: theme.palette.primary.main,
                      fontWeight: 700,
                      textDecoration: "none",
                    }}
                  >
                    قوانین و مقررات
                  </Link>{" "}
                  را می‌پذیرم.
                </Typography>

                <Checkbox
                  checked={privacy}
                  onChange={(event) => setPrivacy(event.target.checked)}
                  disableRipple
                  sx={{
                    p: 1,
                    flexShrink: 0,
                  }}
                />
              </Box>
            </Box>
          </Grid>

          {/* REGISTER BUTTON */}

          <Grid size={{ xs: 12 }}>
            <AuthButton
              loading={!loadingRegisterButton}
              disabled={!username || !password || !confirmPassword || !privacy}
              onClick={handleRegister}
            >
              ثبت‌نام
            </AuthButton>
          </Grid>
        </Grid>

        {/* LOGIN LINK */}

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
              آیا حساب کاربری دارید؟
            </Typography>

            <Typography
              component="span"
              variant="body2"
              fontWeight={800}
              onClick={() => navigate("/login")}
              sx={{
                cursor: "pointer",
                color: "primary.main",
                transition: "opacity 0.2s ease",

                "&:hover": {
                  opacity: 0.75,
                },
              }}
            >
              ورود به حساب
            </Typography>
          </Stack>
        </Box>
      </Box>
    </AuthLayout>
  );
};

export default Register;

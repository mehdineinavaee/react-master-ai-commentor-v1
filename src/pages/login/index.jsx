import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthContext from "../../context/AuthContext";
import { useSnackbarContext } from "../../context/SnackbarContext";

import useLogin from "../../hooks/useLogin";
import { handleValidationErrors } from "../../errors/HandleValidationErrors";

import AuthLayout from "../../layouts/auth/AuthLayout";
import AuthHeader from "../../layouts/auth/AuthHeader";
import PasswordInput from "../../layouts/auth/PasswordInput";
import AuthButton from "../../layouts/auth/AuthButton";

import {
  Box,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  Stack,
  Typography,
} from "@mui/material";

import {
  LockOutlined,
  PhoneAndroid
} from "@mui/icons-material";

const Login = () => {
  const { login } = useContext(AuthContext);
  const { handleOpenSnackbar } = useSnackbarContext();

  const navigate = useNavigate();

  const [remember, setRemember] = useState(
    JSON.parse(localStorage.getItem("remember")) ?? false,
  );

  const [loadingLoginButton, setLoadingLoginButton] = useState(true);

  const {
    username,
    password,

    usernameError,
    passwordError,

    setUsernameError,
    setPasswordError,

    handleUsernameChange,
    handlePasswordChange,
  } = useLogin();

  const handleLogin = async () => {
    setLoadingLoginButton(false);

    try {
      await login(username, password, remember);

      localStorage.setItem("remember", remember);
    } catch (ex) {
      if (ex.response?.status === 422) {
        const errors = ex.response.data.errors;

        const errorMapping = {
          username: setUsernameError,
          password: setPasswordError,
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

    setLoadingLoginButton(true);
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
      {/* ========================================
        HEADER
      ======================================== */}

      <AuthHeader
        icon={<LockOutlined sx={{ fontSize: 34 }} />}
        title="ورود به حساب کاربری"
      />

      {/* ========================================
        FORM
      ======================================== */}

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
                label="شماره موبایل"
                autoComplete="tel"
                placeholder="9999999999"
                onChange={handleUsernameChange}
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
                inputProps={{
                  maxLength: 10,
                  inputMode: "numeric",
                  style: {
                    direction: "ltr",
                    textAlign: "center",
                  },
                }}
              />

              {usernameError && (
                <FormHelperText>{usernameError}</FormHelperText>
              )}
            </FormControl>
          </Grid>

          {/* PASSWORD */}

          <Grid size={{ xs: 12 }}>
            <PasswordInput
              id="password"
              label="رمز عبور"
              value={password}
              error={passwordError}
              onChange={handlePasswordChange}
              autoComplete="current-password"
            />
          </Grid>

          {/* REMEMBER + FORGOT PASSWORD */}

          <Grid size={{ xs: 12 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",

                gap: {
                  xs: 1.5,
                  sm: 0,
                },

                width: "100%",
              }}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    size="small"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                    sx={{
                      color: "text.disabled",

                      "&.Mui-checked": {
                        color: "primary.main",
                      },

                      mr: "3px",
                    }}
                  />
                }
                label={
                  <Typography variant="body2" color="text.secondary">
                    مرا به خاطر بسپار
                  </Typography>
                }
                sx={{
                  m: 0,
                }}
              />

              <Typography
                variant="body2"
                color="primary.main"
                fontWeight={700}
                sx={{
                  cursor: "pointer",

                  transition: "opacity 0.2s ease",

                  "&:hover": {
                    opacity: 0.75,
                  },
                }}
                onClick={() => navigate("/recovery-password")}
              >
                رمز عبور را فراموش کردم
              </Typography>
            </Box>
          </Grid>

          {/* LOGIN BUTTON */}

          <Grid size={{ xs: 12 }}>
            <AuthButton
              loading={!loadingLoginButton}
              disabled={!username || !password}
              onClick={handleLogin}
            >
              ورود به حساب
            </AuthButton>
          </Grid>
        </Grid>

        {/* REGISTER LINK */}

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
              هنوز ثبت‌نام نکرده‌اید؟
            </Typography>

            <Typography
              component="span"
              variant="body2"
              fontWeight={800}
              onClick={() => navigate("/register")}
              sx={{
                cursor: "pointer",
                color: "primary.main",
                transition: "opacity 0.2s ease",

                "&:hover": {
                  opacity: 0.75,
                },
              }}
            >
              ایجاد حساب کاربری
            </Typography>
          </Stack>
        </Box>
      </Box>
    </AuthLayout>
  );
};

export default Login;

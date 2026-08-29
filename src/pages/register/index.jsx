import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Link } from "react-router-dom";
import AuthContext from "../../context/AuthContext";
import SettingsContext from "../../context/SettingsContext";
import { useSnackbarContext } from "../../context/SnackbarContext";
import useRegister from "../../hooks/useRegister";
import { handleValidationErrors } from "../../errors/HandleValidationErrors";
import formBoxStyle from "../../styles/formBoxStyle";

import {
  Box,
  Button,
  Checkbox,
  Container,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  Stack,
  Typography,
  Avatar,
  Divider,
  Paper,
  useTheme,
} from "@mui/material";

import {
  AppRegistration,
  Visibility,
  VisibilityOff,
  PhoneAndroid,
  LockOutlined,
  ArrowBack,
} from "@mui/icons-material";

import CustomWidthTooltip from "../../styles/customWidthTooltip";
import PasswordRules from "../../components/PasswordRules";

const Register = () => {
  const { register } = useContext(AuthContext);
  const { baseImageUrl, settings } = useContext(SettingsContext);
  const { handleOpenSnackbar } = useSnackbarContext();

  const navigate = useNavigate();
  const theme = useTheme();

  const [privacy, setPrivacy] = useState(false);
  const [loadingRegisterButton, setLoadingRegisterButton] = useState(true);

  const countryId = 100;

  const {
    username,
    isPhoneDisabled,
    password,
    showPassword,
    passwordConfirm,
    showPasswordConfirm,
    tooltipOpen,

    usernameError,
    passwordError,
    passwordConfirmError,

    setUsernameError,
    setPasswordError,
    setPasswordConfirmError,

    handleUsernameChange,
    handlePasswordChange,
    handlePasswordConfirmChange,
    handleFocus,
    handleBlur,
    handleShowPassword,
    handleShowPasswordConfirm,
  } = useRegister();

  const handleRegister = async () => {
    setLoadingRegisterButton(false);

    try {
      await register(countryId, username, password, passwordConfirm);
    } catch (ex) {
      if (ex.response?.status === 422) {
        const errors = ex.response.data.errors;

        const errorMapping = {
          username: setUsernameError,
          password: setPasswordError,
          password_confirmation: setPasswordConfirmError,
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
    <Box
      sx={{
        minHeight: "85vh",
        position: "relative",
        overflow: "hidden",

        backgroundImage: settings?.settings?.main_background
          ? `url(${baseImageUrl}${settings.settings.main_background})`
          : theme.gradient.page,

        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",

        display: "flex",
        alignItems: "center",
        justifyContent: "center",

        py: {
          xs: 4,
          sm: 6,
          md: 8,
        },

        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,

          background:
            theme.palette.mode === "light"
              ? "rgba(255,255,255,0.08)"
              : "rgba(0,0,0,0.08)",

          pointerEvents: "none",
        },

        "&::after": {
          content: '""',
          position: "absolute",

          width: 320,
          height: 320,

          borderRadius: "50%",

          background:
            theme.palette.mode === "light"
              ? "rgba(10,102,194,0.06)"
              : "rgba(10,102,194,0.12)",

          bottom: -180,
          left: -100,

          filter: "blur(20px)",

          pointerEvents: "none",
        },
      }}
    >
      <Container
        maxWidth="sm"
        sx={{
          position: "relative",
          zIndex: 1,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            ...formBoxStyle(theme),

            width: "100%",
            borderRadius: {
              xs: 4,
              sm: 5,
            },

            overflow: "hidden",

            backgroundColor:
              theme.palette.mode === "dark"
                ? "rgba(25, 25, 30, 0.92)"
                : "rgba(255, 255, 255, 0.94)",

            backdropFilter: "blur(18px)",

            border: "1px solid",
            borderColor:
              theme.palette.mode === "dark"
                ? "rgba(255,255,255,0.08)"
                : "rgba(255,255,255,0.7)",

            boxShadow:
              theme.palette.mode === "dark"
                ? "0 25px 70px rgba(0,0,0,0.35)"
                : "0 25px 70px rgba(0,0,0,0.18)",

            transition: "all 0.3s ease",

            "&:hover": {
              boxShadow:
                theme.palette.mode === "dark"
                  ? "0 30px 80px rgba(0,0,0,0.45)"
                  : "0 30px 80px rgba(0,0,0,0.22)",
            },
          }}
        >
          {/* Header */}
          <Box
            sx={{
              px: {
                xs: 3,
                sm: 5,
              },
              pt: {
                xs: 4,
                sm: 5,
              },
              pb: 3,
              textAlign: "center",
            }}
          >
            <Avatar
              sx={{
                width: 68,
                height: 68,
                mx: "auto",
                mb: 2,

                background: `linear-gradient(
                  135deg,
                  ${theme.palette.primary.main},
                  ${theme.palette.secondary.main}
                )`,

                color: "#fff",

                boxShadow: `0 10px 30px ${theme.palette.primary.main}40`,
              }}
            >
              <AppRegistration sx={{ fontSize: 34 }} />
            </Avatar>

            <Typography
              component="h1"
              variant="h5"
              fontWeight={800}
              color="text.primary"
              sx={{
                mb: 1,
              }}
            >
              ایجاد حساب کاربری
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                lineHeight: 1.8,
              }}
            >
              برای شروع، اطلاعات خود را وارد کنید
            </Typography>
          </Box>

          <Divider sx={{ opacity: 0.6 }} />

          {/* Form */}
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
              {/* Mobile */}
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
                    placeholder="مثلاً 9191785593"
                    disabled={isPhoneDisabled}
                    sx={inputSx}
                    startAdornment={
                      <InputAdornment position="start">
                        <PhoneAndroid
                          sx={{
                            color: "text.secondary",
                            fontSize: 21,
                          }}
                        />
                      </InputAdornment>
                    }
                    endAdornment={
                      <InputAdornment position="end">
                        <Typography
                          variant="body2"
                          fontWeight={700}
                          sx={{
                            direction: "ltr",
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
                        textAlign: "left",
                      },
                    }}
                  />

                  {usernameError && (
                    <FormHelperText>{usernameError}</FormHelperText>
                  )}
                </FormControl>
              </Grid>

              {/* Password */}
              <Grid size={{ xs: 12 }}>
                <CustomWidthTooltip
                  title={<PasswordRules />}
                  open={tooltipOpen}
                  placement="top-end"
                >
                  <FormControl
                    fullWidth
                    variant="outlined"
                    error={Boolean(passwordError)}
                    required
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  >
                    <InputLabel htmlFor="password">رمز عبور</InputLabel>

                    <OutlinedInput
                      id="password"
                      value={password ?? ""}
                      onChange={handlePasswordChange}
                      autoComplete="new-password"
                      placeholder="رمز عبور خود را وارد کنید"
                      type={showPassword ? "text" : "password"}
                      label="رمز عبور"
                      sx={inputSx}
                      startAdornment={
                        <InputAdornment position="start">
                          <LockOutlined
                            sx={{
                              color: "text.secondary",
                              fontSize: 21,
                            }}
                          />
                        </InputAdornment>
                      }
                      endAdornment={
                        <InputAdornment position="end">
                          <IconButton
                            aria-label="نمایش رمز عبور"
                            onClick={handleShowPassword}
                            edge="end"
                            sx={{
                              borderRadius: 2,
                            }}
                          >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      }
                      inputProps={{
                        style: {
                          direction: "ltr",
                          textAlign: "left",
                        },
                      }}
                    />

                    {passwordError && (
                      <FormHelperText>{passwordError}</FormHelperText>
                    )}
                  </FormControl>
                </CustomWidthTooltip>
              </Grid>

              {/* Confirm Password */}
              <Grid size={{ xs: 12 }}>
                <FormControl
                  fullWidth
                  variant="outlined"
                  error={Boolean(passwordConfirmError)}
                  required
                >
                  <InputLabel htmlFor="passwordConfirm">
                    تکرار رمز عبور
                  </InputLabel>

                  <OutlinedInput
                    id="passwordConfirm"
                    value={passwordConfirm ?? ""}
                    onChange={handlePasswordConfirmChange}
                    autoComplete="new-password"
                    placeholder="رمز عبور را دوباره وارد کنید"
                    type={showPasswordConfirm ? "text" : "password"}
                    label="تکرار رمز عبور"
                    sx={inputSx}
                    startAdornment={
                      <InputAdornment position="start">
                        <LockOutlined
                          sx={{
                            color: "text.secondary",
                            fontSize: 21,
                          }}
                        />
                      </InputAdornment>
                    }
                    endAdornment={
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="نمایش تکرار رمز عبور"
                          onClick={handleShowPasswordConfirm}
                          edge="end"
                          sx={{
                            borderRadius: 2,
                          }}
                        >
                          {showPasswordConfirm ? (
                            <VisibilityOff />
                          ) : (
                            <Visibility />
                          )}
                        </IconButton>
                      </InputAdornment>
                    }
                    inputProps={{
                      style: {
                        direction: "ltr",
                        textAlign: "left",
                      },
                    }}
                  />

                  {passwordConfirmError && (
                    <FormHelperText>{passwordConfirmError}</FormHelperText>
                  )}
                </FormControl>
              </Grid>

              {/* Privacy */}
              <Grid size={{ xs: 12 }}>
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 3,
                    backgroundColor: "action.hover",
                    border: "1px solid",
                    borderColor: privacy ? "primary.main" : "divider",

                    transition: "all 0.2s ease",
                  }}
                >
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={privacy}
                        onChange={(event) => setPrivacy(event.target.checked)}
                        icon={
                          <Box
                            sx={{
                              width: 20,
                              height: 20,
                              border: "2px solid",
                              borderColor: "text.disabled",
                              borderRadius: 1.2,
                            }}
                          />
                        }
                      />
                    }
                    label={
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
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
                        را مطالعه کرده‌ام و می‌پذیرم.
                      </Typography>
                    }
                    sx={{
                      m: 0,
                      alignItems: "center",
                    }}
                  />
                </Box>
              </Grid>

              {/* Register Button */}
              <Grid size={{ xs: 12 }}>
                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  loadingPosition="start"
                  loading={!loadingRegisterButton}
                  disabled={
                    !username ||
                    isPhoneDisabled ||
                    !password ||
                    !passwordConfirm ||
                    !privacy
                  }
                  onClick={handleRegister}
                  endIcon={loadingRegisterButton ? <ArrowBack /> : null}
                  sx={{
                    minHeight: 54,
                    mt: 0.5,
                    borderRadius: 3,

                    fontSize: "1rem",
                    fontWeight: 800,

                    background:
                      theme.palette.mode === "dark"
                        ? `linear-gradient(
                            135deg,
                            ${theme.palette.primary.main},
                            ${theme.palette.primary.dark}
                          )`
                        : `linear-gradient(
                            135deg,
                            ${theme.palette.primary.main},
                            ${theme.palette.primary.dark}
                          )`,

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
                  }}
                >
                  ثبت نام
                </Button>
              </Grid>
            </Grid>

            {/* Login */}
            <Stack
              direction="row"
              justifyContent="center"
              alignItems="center"
              spacing={0.7}
              sx={{
                mt: 3,
              }}
            >
              <Typography variant="body2" color="text.secondary">
                قبلاً حساب کاربری دارید؟
              </Typography>

              <Typography
                component="span"
                variant="body2"
                color="primary.main"
                fontWeight={800}
                onClick={() => navigate("/login")}
                sx={{
                  cursor: "pointer",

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
        </Paper>
      </Container>
    </Box>
  );
};

export default Register;

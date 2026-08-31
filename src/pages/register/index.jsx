import { useContext, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import AuthContext from "../../context/AuthContext";
import SettingsContext from "../../context/SettingsContext";
import { useSnackbarContext } from "../../context/SnackbarContext";

import useRegister from "../../hooks/useRegister";
import { handleValidationErrors } from "../../errors/HandleValidationErrors";

import {
  Box,
  Button,
  Checkbox,
  FormControl,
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

import JamehMosque from "../../assets/images/Jameh-Mosque.jpg";

const Register = () => {
  const { register } = useContext(AuthContext);
  const { baseImageUrl, settings } = useContext(SettingsContext);

  const navigate = useNavigate();
  const theme = useTheme();

  const { handleOpenSnackbar } = useSnackbarContext();

  const coverImage = settings?.login_image
    ? `${baseImageUrl}/${settings.login_image}`
    : JamehMosque;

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
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",

        px: {
          xs: 1.5,
          sm: 2,
          md: 0,
        },

        py: {
          xs: 2,
          sm: 3,
          md: 4,
        },
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 1200,

          position: "relative",
          display: "flex",

          flexDirection: {
            xs: "column",
            md: "row",
          },

          overflow: "hidden",

          borderRadius: {
            xs: 4,
            sm: 4,
            md: 5,
          },

          background:
            theme.palette.mode === "dark"
              ? "linear-gradient(135deg, rgba(35, 38, 50, 0.72), rgba(18, 20, 28, 0.58))"
              : "linear-gradient(135deg, rgba(255,255,255,0.72), rgba(245,248,255,0.58))",

          backdropFilter: "blur(24px) saturate(180%)",
          WebkitBackdropFilter: "blur(24px) saturate(180%)",

          border:
            theme.palette.mode === "dark"
              ? "1px solid rgba(255,255,255,0.12)"
              : "1px solid rgba(255,255,255,0.75)",

          boxShadow:
            theme.palette.mode === "dark"
              ? `
                0 40px 100px rgba(0,0,0,0.45),
                0 15px 35px rgba(0,0,0,0.25),
                inset 0 1px 0 rgba(255,255,255,0.08)
              `
              : `
                0 40px 100px rgba(20,30,60,0.16),
                0 15px 35px rgba(20,30,60,0.08),
                inset 0 1px 0 rgba(255,255,255,0.9)
              `,
        }}
      >
        {/* =============================================
            MOBILE HEADER BACKGROUND
            فقط در موبایل
        ============================================= */}

        <Box
          sx={{
            display: {
              xs: "block",
              md: "none",
            },

            position: "absolute",

            top: 0,
            left: 0,
            right: 0,

            height: 185,

            backgroundImage: `url("${coverImage}")`,
            backgroundPosition: "center top",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",

            opacity: {
              xs: 0.48,
              sm: 0.42,
            },

            transform: "scale(1.04)",

            pointerEvents: "none",

            zIndex: 0,
          }}
        />

        {/* =============================================
            DESKTOP COVER
        ============================================= */}

        <Box
          sx={{
            position: "relative",

            width: "50%",

            minHeight: 600,

            display: {
              xs: "none",
              md: "flex",
            },

            alignItems: "center",
            justifyContent: "center",

            overflow: "hidden",

            background: `url("${coverImage}") center/cover no-repeat`,

            zIndex: 1,
          }}
        />

        {/* =============================================
            REGISTER FORM
        ============================================= */}

        <Box
          sx={{
            position: "relative",

            width: {
              xs: "100%",
              md: "50%",
            },

            display: "flex",
            alignItems: "center",
            justifyContent: "center",

            px: {
              xs: 2.5,
              sm: 4,
              md: 5,
              lg: 6,
            },

            py: {
              xs: 4,
              sm: 5,
              md: 5,
            },

            boxSizing: "border-box",

            zIndex: 1,
          }}
        >
          <Box
            sx={{
              width: "100%",
              maxWidth: 520,
            }}
          >
            {/* =============================================
                HEADER
                تصویر موبایل فقط پشت این بخش دیده می‌شود
            ============================================= */}

            <Box
              sx={{
                position: "relative",

                textAlign: "center",

                pt: {
                  xs: 1,
                  sm: 2,
                },

                pb: 3,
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
                  mb: 2,
                }}
              >
                ایجاد حساب کاربری
              </Typography>
            </Box>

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
                        placeholder="رمز عبور"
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
                              {showPassword ? (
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
                            textAlign: "center",
                          },
                        }}
                      />

                      {passwordError && (
                        <FormHelperText>{passwordError}</FormHelperText>
                      )}
                    </FormControl>
                  </CustomWidthTooltip>
                </Grid>

                {/* CONFIRM PASSWORD */}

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
                      placeholder="تکرار رمز عبور"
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
                          textAlign: "center",
                        },
                      }}
                    />

                    {passwordConfirmError && (
                      <FormHelperText>{passwordConfirmError}</FormHelperText>
                    )}
                  </FormControl>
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

                      background: `linear-gradient(
                        135deg,
                        ${theme.palette.primary.main},
                        ${theme.palette.primary.dark}
                      )`,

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
                    }}
                  >
                    ثبت‌نام
                  </Button>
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
                  justifyContent="center"
                  alignItems="center"
                  spacing={0.7}
                  sx={{
                    mt: 3,
                  }}
                >
                  <Typography variant="body2" color="text.secondary">
                    آیا حساب کاربری دارید؟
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
            </Box>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default Register;

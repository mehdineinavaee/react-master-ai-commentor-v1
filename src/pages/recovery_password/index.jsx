import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

import SettingsContext from "../../context/SettingsContext";
import { useSnackbarContext } from "../../context/SnackbarContext";

import useServices from "../../utils/useServices";
import useRecoveryPassword from "../../hooks/useRecoveryPassword";
import { handleValidationErrors } from "../../errors/HandleValidationErrors";

import {
  Avatar,
  Box,
  Button,
  FormControl,
  FormHelperText,
  Grid,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  Paper,
  Typography,
  useTheme,
} from "@mui/material";

import { ArrowBack, LockReset, PhoneAndroid } from "@mui/icons-material";

import JamehMosque from "../../assets/images/Jameh-Mosque.jpg";

const RecoveryPassword = () => {
  const { baseImageUrl, settings } = useContext(SettingsContext);
  const { handleOpenSnackbar } = useSnackbarContext();
  const { postMethod } = useServices();

  const navigate = useNavigate();
  const theme = useTheme();

  const [loadingRecoveryButton, setLoadingRecoveryButton] = useState(true);

  const { username, usernameError, setUsernameError, handleUsernameChange } =
    useRecoveryPassword();

  const coverImage = settings?.login_image
    ? `${baseImageUrl}/${settings.login_image}`
    : JamehMosque;

  const handleRecovery = async () => {
    setLoadingRecoveryButton(false);

    try {
      const obj = {
        username,
      };

      const { data: response } = await postMethod(
        "/password/reset/request",
        obj,
      );

      if (response?.status >= 200 && response?.status <= 206) {
        if (response.user === null) {
          handleOpenSnackbar({
            severity: "error",
            message: "کاربری با این شماره تماس یافت نشد",
          });
        } else {
          handleOpenSnackbar({
            message: response.message,
          });

          navigate(`/recovery-password/${username}`);
        }
      }
    } catch (ex) {
      if (ex.response?.status === 422) {
        const errors = ex.response.data.errors;

        const errorMapping = {
          username: setUsernameError,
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

    setLoadingRecoveryButton(true);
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
        RECOVERY PASSWORD FORM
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
            {/* ========================================
                HEADER
            ======================================== */}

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
                <LockReset sx={{ fontSize: 34 }} />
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
                بازیابی رمز عبور
              </Typography>
            </Box>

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
                {/* PHONE NUMBER */}

                <Grid size={{ xs: 12 }}>
                  <FormControl
                    fullWidth
                    variant="outlined"
                    error={Boolean(usernameError)}
                    required
                  >
                    <InputLabel htmlFor="username">شماره تلفن</InputLabel>

                    <OutlinedInput
                      id="username"
                      type="tel"
                      label="شماره تلفن"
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

                {/* RECOVERY BUTTON */}

                <Grid size={{ xs: 12 }}>
                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    loadingPosition="start"
                    loading={!loadingRecoveryButton}
                    disabled={!username}
                    onClick={handleRecovery}
                    endIcon={loadingRecoveryButton ? <ArrowBack /> : null}
                    sx={{
                      minHeight: 54,

                      mt: 0.5,

                      borderRadius: 3,

                      fontSize: "1rem",

                      fontWeight: 800,

                      background: theme.palette.primary.main,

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
                    ارسال رمز موقت
                  </Button>
                </Grid>
              </Grid>

              {/* BACK TO LOGIN */}

              <Box
                sx={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",

                  mt: 3,
                }}
              >
                <Typography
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
                  بازگشت به صفحه ورود
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default RecoveryPassword;

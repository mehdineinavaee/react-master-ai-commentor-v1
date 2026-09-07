import { useContext, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import useServices from "../../utils/useServices";

import SettingsContext from "../../context/SettingsContext";
import AuthContext from "../../context/AuthContext";
import { useSnackbarContext } from "../../context/SnackbarContext";

import { persian2english } from "../../components/ConvertDigits";
import { handleValidationErrors } from "../../errors/HandleValidationErrors";

import {
  Box,
  Button,
  Grid,
  Avatar,
  Typography,
  Paper,
  FormControl,
  InputLabel,
  OutlinedInput,
  InputAdornment,
  IconButton,
  FormHelperText,
  useTheme,
  CircularProgress,
} from "@mui/material";

import {
  LockReset,
  Visibility,
  VisibilityOff,
  ArrowBack,
} from "@mui/icons-material";

import CustomWidthTooltip from "../../styles/customWidthTooltip";
import PasswordRules from "../../components/PasswordRules";

import JamehMosque from "../../assets/images/Jameh-Mosque.jpg";

import { MuiOtpInput } from "mui-one-time-password-input";
import otpInputStyle from "../../styles/otpInputStyle";

const TemporaryCode = () => {
  const { username } = useParams();

  const navigate = useNavigate();

  const { postMethod } = useServices();

  const { baseImageUrl, settings } = useContext(SettingsContext);

  const { isSendingCode, newTemporaryCode, seconds } = useContext(AuthContext);

  const { handleOpenSnackbar } = useSnackbarContext();

  const theme = useTheme();

  /*
  |--------------------------------------------------------------------------
  | State
  |--------------------------------------------------------------------------
  */

  const [loadingUpdateButton, setLoadingUpdateButton] = useState(true);

  const [temporaryCode, setTemporaryCode] = useState("");

  const [newPassword, setNewPassword] = useState("");

  const [newPasswordError, setNewPasswordError] = useState("");

  const [showNewPassword, setShowNewPassword] = useState(false);

  const [confirmPassword, setConfirmPassword] = useState("");

  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [tooltipOpen, setTooltipOpen] = useState(false);

  /*
  |--------------------------------------------------------------------------
  | Cover Image
  |--------------------------------------------------------------------------
  */

  const coverImage = settings?.login_image
    ? `${baseImageUrl}/${settings.login_image}`
    : JamehMosque;

  /*
  |--------------------------------------------------------------------------
  | Password Visibility
  |--------------------------------------------------------------------------
  */

  const handleShowNewPassword = () => {
    setShowNewPassword((previous) => !previous);
  };

  const handleShowConfirmPassword = () => {
    setShowConfirmPassword((previous) => !previous);
  };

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
      message: wrong_temporary_code,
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
      setNewPasswordError(new_password_required);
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
      setConfirmPasswordError(confirm_password_required);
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

      const response = await postMethod("/password/reset", obj);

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

  /*
  |--------------------------------------------------------------------------
  | Input Style
  |--------------------------------------------------------------------------
  */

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

  /*
  |--------------------------------------------------------------------------
  | Render
  |--------------------------------------------------------------------------
  */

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
              ? "linear-gradient(135deg, rgba(35,38,50,0.72), rgba(18,20,28,0.58))"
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
        {/* =====================================================
            MOBILE COVER
        ===================================================== */}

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

        {/* =====================================================
            DESKTOP COVER
        ===================================================== */}

        <Box
          sx={{
            position: "relative",

            width: "50%",

            minHeight: 700,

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

        {/* =====================================================
            FORM
        ===================================================== */}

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
            {/* =================================================
                HEADER
            ================================================= */}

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
                <LockReset
                  sx={{
                    fontSize: 34,
                  }}
                />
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
                بازیابی و تغییر رمز عبور
              </Typography>

              <Typography variant="body2" color="text.secondary">
                رمز موقت و رمز عبور جدید را وارد کنید
              </Typography>
            </Box>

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
                          <CircularProgress
                            size={16}
                            thickness={5}
                            color="inherit"
                          />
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
                    <FormControl
                      fullWidth
                      variant="outlined"
                      error={Boolean(newPasswordError)}
                      required
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    >
                      <InputLabel htmlFor="newPassword">رمز جدید</InputLabel>

                      <OutlinedInput
                        id="newPassword"
                        value={newPassword ?? ""}
                        onChange={handleNewPasswordChange}
                        autoComplete="new-password"
                        placeholder="رمز جدید"
                        type={showNewPassword ? "text" : "password"}
                        label="رمز جدید"
                        sx={inputSx}
                        startAdornment={
                          <InputAdornment position="end">
                            <LockReset
                              sx={{
                                color: "text.secondary",
                                fontSize: 21,
                              }}
                            />
                          </InputAdornment>
                        }
                        endAdornment={
                          <InputAdornment position="start">
                            <IconButton
                              aria-label="نمایش رمز جدید"
                              onClick={handleShowNewPassword}
                              edge="end"
                              sx={{
                                borderRadius: 2,
                              }}
                            >
                              {showNewPassword ? (
                                <VisibilityOff />
                              ) : (
                                <Visibility />
                              )}
                            </IconButton>
                          </InputAdornment>
                        }
                        inputProps={{
                          maxLength: 30,
                          style: {
                            direction: "ltr",
                            textAlign: "center",
                          },
                        }}
                      />

                      {newPasswordError && (
                        <FormHelperText>{newPasswordError}</FormHelperText>
                      )}
                    </FormControl>
                  </CustomWidthTooltip>
                </Grid>

                {/* =================================================
                    CONFIRM PASSWORD
                ================================================= */}

                <Grid size={{ xs: 12 }}>
                  <FormControl
                    fullWidth
                    variant="outlined"
                    error={Boolean(confirmPasswordError)}
                    required
                  >
                    <InputLabel htmlFor="confirmPassword">
                      تکرار رمز جدید
                    </InputLabel>

                    <OutlinedInput
                      id="confirmPassword"
                      value={confirmPassword ?? ""}
                      onChange={handleConfirmPasswordChange}
                      autoComplete="new-password"
                      placeholder="تکرار رمز جدید"
                      type={showConfirmPassword ? "text" : "password"}
                      label="تکرار رمز جدید"
                      sx={inputSx}
                      startAdornment={
                        <InputAdornment position="end">
                          <LockReset
                            sx={{
                              color: "text.secondary",
                              fontSize: 21,
                            }}
                          />
                        </InputAdornment>
                      }
                      endAdornment={
                        <InputAdornment position="start">
                          <IconButton
                            aria-label="نمایش تکرار رمز جدید"
                            onClick={handleShowConfirmPassword}
                            edge="end"
                            sx={{
                              borderRadius: 2,
                            }}
                          >
                            {showConfirmPassword ? (
                              <VisibilityOff />
                            ) : (
                              <Visibility />
                            )}
                          </IconButton>
                        </InputAdornment>
                      }
                      inputProps={{
                        maxLength: 30,
                        style: {
                          direction: "ltr",
                          textAlign: "center",
                        },
                      }}
                    />

                    {confirmPasswordError && (
                      <FormHelperText>{confirmPasswordError}</FormHelperText>
                    )}
                  </FormControl>
                </Grid>

                {/* =================================================
                    BUTTON
                ================================================= */}

                <Grid size={{ xs: 12 }}>
                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    loadingPosition="start"
                    loading={!loadingUpdateButton}
                    disabled={
                      !username ||
                      temporaryCode.length < 4 ||
                      !newPassword ||
                      !confirmPassword
                    }
                    onClick={handleUpdate}
                    endIcon={loadingUpdateButton ? <ArrowBack /> : null}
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
                    تغییر رمز عبور
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default TemporaryCode;

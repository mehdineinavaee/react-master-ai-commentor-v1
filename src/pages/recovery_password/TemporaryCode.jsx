import { useContext, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useServices from "../../utils/useServices";
import { tokens } from "../../theme";
import SettingsContext from "../../context/SettingsContext";
import AuthContext from "../../context/AuthContext";
import { useSnackbarContext } from "../../context/SnackbarContext";
import { persian2english } from "../../components/ConvertDigits";
import { handleValidationErrors } from "../../errors/HandleValidationErrors";
import formBoxStyle from "../../styles/formBoxStyle";
import {
  Container,
  Box,
  Button,
  Grid,
  useTheme,
  Avatar,
  Typography,
  FormControl,
  InputLabel,
  OutlinedInput,
  InputAdornment,
  IconButton,
  FormHelperText,
} from "@mui/material";
import { LockOutlined, Visibility } from "@mui/icons-material";
import CustomWidthTooltip from "../../styles/customWidthTooltip";
import { MuiOtpInput } from "mui-one-time-password-input";
import otpInputStyle from "../../styles/otpInputStyle";
import PasswordRules from "../../components/PasswordRules";

const TemporaryCode = () => {
  const { countryID: countryId } = useParams();
  const { username: username } = useParams();
  const navigate = useNavigate();
  const { postMethod } = useServices();
  const theme = useTheme();
  const mode = theme.palette.mode;
  const colors = tokens(mode);
  const { baseImageUrl, settings } = useContext(SettingsContext);
  const { newTemporaryCode, seconds, setSeconds } = useContext(AuthContext);
  const { handleOpenSnackbar } = useSnackbarContext();
  const [loadingUpdateButton, setLoadingUpdateButton] = useState(true);
  const [temporaryCode, setTemporaryCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordError, setNewPasswordError] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [tooltipOpen, setTooltipOpen] = useState(false);

  // useEffect(() => {
  //   if (seconds > 0) {
  //     const timer = setInterval(() => {
  //       setSeconds((prevSeconds) => prevSeconds - 1);
  //     }, 1000);

  //     return () => clearInterval(timer);
  //   }
  //   // eslint-disable-next-line
  // }, [seconds]);

  const handleShowNewPassword = () =>
    setShowNewPassword((showNewPass) => !showNewPass);
  const handleShowConfirmPassword = () =>
    setShowConfirmPassword((showConfirmPass) => !showConfirmPass);

  const handleUpdate = async () => {
    setLoadingUpdateButton(false);

    try {
      const obj = {
        country_id: countryId,
        username: username,
        temporary_code: temporaryCode,
        new_password: newPassword,
        confirm_password: confirmPassword,
      };

      const response = await postMethod("/password/reset", obj);
      const data = await response?.data;

      if (data?.status === 200) {
        handleOpenSnackbar({ message: data.message });
        navigate("/login");
      } else {
        alert("چیزی اشتباه پیش رفت!");
      }
    } catch (ex) {
      if (ex.response && ex.response.status === 404) {
        handleOpenSnackbar({
          severity: "error",
          // message: "کاربر قبلاً حذف شده است"
          message: user_deleted,
        });
      }
      if (ex.response && ex.response?.status === 422) {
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
    }

    setLoadingUpdateButton(true);
  };

  const preventLetters = (to) => {
    const toRegex = /^[0-9]*$/;
    return toRegex.test(to);
  };

  const handleTemporaryCodeChange = (newValue) => {
    if (preventLetters(newValue)) {
      setTemporaryCode(persian2english(newValue));
    } else {
      handleOpenSnackbar({
        severity: "error",
        // message: "رمز موقت وارد شده اشتباه است"
        message: wrong_temporary_code,
      });
    }
  };

  const handleNewPasswordChange = (e) => {
    const currentValue = e.target.value;
    setNewPassword(persian2english(currentValue));
    if (currentValue?.length === 0) {
      // setNewPasswordError("تکمیل گزینه رمز جدید الزامی است");
      setNewPasswordError(new_password_required);
    } else {
      setNewPasswordError("");
    }
  };

  const handleConfirmPasswordChange = (e) => {
    const currentValue = e.target.value;
    setConfirmPassword(persian2english(currentValue));
    if (currentValue?.length === 0) {
      // setConfirmPasswordError("تکمیل گزینه تکرار رمز جدید الزامی است");
      setConfirmPasswordError(confirm_password_required);
    } else {
      setConfirmPasswordError("");
    }
  };

  const handleFocus = () => {
    setTooltipOpen(true);
  };

  const handleBlur = () => {
    setTooltipOpen(false);
  };

  return (
    <Box
      sx={{
        backgroundImage: settings?.settings?.main_background
          ? `url(${baseImageUrl}${settings.settings.main_background})`
          : "none",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        height: "85vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Box sx={formBoxStyle(theme)} borderRadius="20px">
        <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
          <Container>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Avatar>
                <LockOutlined
                  sx={{
                    color: mode === "light" ? colors.black : colors.white,
                  }}
                />
              </Avatar>
            </Box>
            <Box
              sx={{
                marginBottom: "35px",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Typography
                component="h1"
                variant="h6"
                sx={{
                  color: mode === "light" ? colors.black : colors.white,
                }}
              >
                بازیابی و تغییر رمز عبور
              </Typography>
            </Box>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Typography variant="h6" color="text.primary">
                    {/* {seconds > 0 ? ( */}
                    <Box>
                      زمان باقیمانده: <strong>{seconds}</strong> ثانیه
                    </Box>
                    {/* ) : ( */}
                    <Typography
                      component="span"
                      variant="h6"
                      sx={{
                        cursor: "pointer",
                        fontWeight: 700,
                        color:
                          mode === "light"
                            ? colors.primary[500]
                            : colors.secondary[500],
                      }}
                      onClick={() => newTemporaryCode(countryId, username)}
                    >
                      ارسال مجدد رمز موقت
                    </Typography>
                    {/* )} */}
                  </Typography>
                </Box>
              </Grid>
              <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                <MuiOtpInput
                  length={4}
                  value={temporaryCode}
                  onChange={handleTemporaryCodeChange}
                  TextFieldsProps={otpInputStyle.textFieldsProps}
                  style={otpInputStyle.style}
                  autoFocus
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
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
                      value={newPassword ?? ""}
                      onChange={handleNewPasswordChange}
                      autoComplete="off"
                      placeholder="رمز جدید را وارد کنید"
                      inputProps={{
                        min: 0,
                        style: { direction: "ltr", textAlign: "center" },
                      }}
                      type={showNewPassword ? "text" : "password"}
                      endAdornment={
                        <InputAdornment position="start">
                          <IconButton
                            aria-label="toggle new password visibility"
                            onClick={handleShowNewPassword}
                            edge="end"
                          >
                            {showNewPassword ? (
                              <Visibility />
                            ) : (
                              <VisibilityOff />
                            )}
                          </IconButton>
                        </InputAdornment>
                      }
                      label="رمز جدید"
                    />
                    {newPasswordError && (
                      <FormHelperText>{newPasswordError}</FormHelperText>
                    )}
                  </FormControl>
                </CustomWidthTooltip>
              </Grid>
              <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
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
                    value={confirmPassword ?? ""}
                    onChange={handleConfirmPasswordChange}
                    autoComplete="off"
                    placeholder="تکرار رمز جدید را وارد کنید"
                    inputProps={{
                      min: 0,
                      style: { direction: "ltr", textAlign: "center" },
                    }}
                    type={showConfirmPassword ? "text" : "password"}
                    endAdornment={
                      <InputAdornment position="start">
                        <IconButton
                          aria-label="toggle password confirm visibility"
                          onClick={handleShowConfirmPassword}
                          edge="end"
                        >
                          {showConfirmPassword ? (
                            <Visibility />
                          ) : (
                            <VisibilityOff />
                          )}
                        </IconButton>
                      </InputAdornment>
                    }
                    label={confirm_password}
                  />
                  {confirmPasswordError && (
                    <FormHelperText>{confirmPasswordError}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  sx={{
                    borderRadius: 28,
                    color: colors.white,
                  }}
                  loadingPosition="start"
                  loading={!loadingUpdateButton}
                  disabled={
                    !username ||
                    temporaryCode.length < 4 ||
                    !newPassword ||
                    !confirmPassword
                  }
                  onClick={handleUpdate}
                >
                  ثبت
                </Button>
              </Grid>
            </Grid>
          </Container>
        </Grid>
      </Box>
    </Box>
  );
};

export default TemporaryCode;

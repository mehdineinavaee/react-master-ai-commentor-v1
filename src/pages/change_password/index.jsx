import { useState } from "react";
import useServices from "../../utils/useServices";
import { useSnackbarContext } from "../../context/SnackbarContext";
import { persian2english } from "../../components/ConvertDigits";
import { handleValidationErrors } from "../../errors/HandleValidationErrors";
import CustomWidthTooltip from "../../styles/customWidthTooltip";
import {
  Box,
  Button,
  Container,
  FormControl,
  FormHelperText,
  Grid,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  TextField,
  useTheme,
} from "@mui/material";
import { Visibility, Lock } from "@mui/icons-material";
import formBoxStyle from "../../styles/formBoxStyle";
import PasswordRules from "../../components/PasswordRules";

const ChangePassword = () => {
  const { postMethod } = useServices();
  const { handleOpenSnackbar } = useSnackbarContext();
  const theme = useTheme();
  const [loading, setLoading] = useState(true);
  const [currentPassword, setCurrentPassword] = useState("");
  const [currentPasswordError, setCurrentPasswordError] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordError, setNewPasswordError] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [tooltipOpen, setTooltipOpen] = useState(false);

  const handleShowNewPassword = () =>
    setShowNewPassword((showNewPass) => !showNewPass);
  const handleShowConfirmPassword = () =>
    setShowConfirmPassword((showConfirmPass) => !showConfirmPass);

  const handleChangePassword = async () => {
    setLoading(false);

    try {
      const obj = {
        current_password: currentPassword,
        new_password: newPassword,
        confirm_password: confirmPassword,
      };

      const response = await postMethod("/password/change", obj);

      if (response) {
        handleOpenSnackbar({
          message: "رمز عبور با موفقیت تغییر کرد",
        });
      }
    } catch (ex) {
      if (ex.response && ex.response?.status === 422) {
        const errors = ex.response.data.errors;
        const errorMapping = {
          current_password: setCurrentPasswordError,
          new_password: setNewPasswordError,
          confirm_password: setConfirmPasswordError,
        };
        handleValidationErrors(errors, errorMapping);
      }
    }

    setLoading(true);
  };

  const handleCurrentPasswordChange = (e) => {
    const currentValue = e.target.value;
    setCurrentPassword(persian2english(currentValue));
    if (currentValue?.length === 0) {
      setCurrentPasswordError("تکمیل گزینه رمز فعلی الزامی است");
    } else {
      setCurrentPasswordError("");
    }
  };

  const handleNewPasswordChange = (e) => {
    const currentValue = e.target.value;
    setNewPassword(persian2english(currentValue));
    if (currentValue?.length === 0) {
      setNewPasswordError("تکمیل گزینه رمز جدید الزامی است");
    } else {
      setNewPasswordError("");
    }
  };

  const handleConfirmPasswordChange = (e) => {
    const currentValue = e.target.value;
    setConfirmPassword(persian2english(currentValue));
    if (currentValue?.length === 0) {
      setConfirmPasswordError("تکمیل گزینه تکرار رمز جدید الزامی است");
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
        height: "85vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Box sx={formBoxStyle(theme)} borderRadius="20px">
        <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
          <Container>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                <TextField
                  value={currentPassword ?? ""}
                  type="text"
                  onChange={handleCurrentPasswordChange}
                  required
                  autoComplete="off"
                  fullWidth
                  label="رمز فعلی"
                  placeholder="رمز فعلی را وارد کنید"
                  variant="outlined"
                  slotProps={{
                    input: {
                      endAdornment: (
                        <InputAdornment position="start">
                          <Lock />
                        </InputAdornment>
                      ),
                    },
                    htmlInput: {
                      min: 0,
                      style: {
                        direction: "ltr",
                        textAlign: "center",
                      },
                    },
                  }}
                  error={Boolean(currentPasswordError)}
                  helperText={currentPasswordError}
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
                      slotProps={{
                        input: {
                          min: 0,
                          style: {
                            direction: "ltr",
                            textAlign: "center",
                          },
                        },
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
                    type={showConfirmPassword ? "text" : "password"}
                    slotProps={{
                      htmlInput: {
                        min: 0,
                        style: {
                          direction: "ltr",
                          textAlign: "center",
                        },
                      },
                    }}
                    endAdornment={
                      <InputAdornment position="start">
                        <IconButton
                          aria-label="toggle password visibility"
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
                    label="تکرار رمز عبور"
                  />
                  {confirmPasswordError && (
                    <FormHelperText>{confirmPasswordError}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                <Button
                  variant="contained"
                  size="large"
                  fullWidth
                  loadingPosition="start"
                  loading={!loading}
                  disabled={
                    !currentPassword || !newPassword || !confirmPassword
                  }
                  onClick={handleChangePassword}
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

export default ChangePassword;

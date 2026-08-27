import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { tokens } from "../../theme";
import AuthContext from "../../context/AuthContext";
import SettingsContext from "../../context/SettingsContext";
import { useSnackbarContext } from "../../context/SnackbarContext";
import useRegister from "../../hooks/useRegister";
import { handleValidationErrors } from "../../errors/HandleValidationErrors";
import formBoxStyle from "../../styles/formBoxStyle";
import {
  Container,
  Stack,
  Avatar,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Grid,
  Typography,
  useTheme,
  FormControl,
  InputLabel,
  IconButton,
  InputAdornment,
  OutlinedInput,
  FormHelperText
} from "@mui/material";
import {
  AppRegistration,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";
import CustomWidthTooltip from "../../styles/customWidthTooltip";
import PasswordRules from "../../components/PasswordRules";

const Register = () => {
  const { register } = useContext(AuthContext);
  const { baseImageUrl, settings } = useContext(SettingsContext);
  const { handleOpenSnackbar } = useSnackbarContext();
  const theme = useTheme();
  const mode = theme.palette.mode;
  const colors = tokens(mode);
  const [privacy, setPrivacy] = useState(false);
  const [loadingRegisterButton, setLoadingRegisterButton] = useState(true);

  const {
    // values
    username,
    isPhoneDisabled,
    password,
    showPassword,
    passwordConfirm,
    showPasswordConfirm,
    tooltipOpen,

    // error messages
    usernameError,
    passwordError,
    passwordConfirmError,

    // setters if needed elsewhere
    setUsernameError,
    setPasswordError,
    setPasswordConfirmError,

    // handlers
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
      await register(
        countryId, // 100
        username, // 9191785593
        password,
        passwordConfirm,
      );
    } catch (ex) {
      // console.log(ex.response);
      if (ex.response && ex.response?.status === 422) {
        const errors = ex.response.data.errors;
        const errorMapping = {
          country_id: setCountryIdError,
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
        <Grid>
          <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
            <Container>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <Avatar>
                  <AppRegistration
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
                  عضویت
                </Typography>
              </Box>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                  <FormControl
                    fullWidth
                    variant="outlined"
                    error={Boolean(usernameError)}
                    required
                  >
                    <InputLabel htmlFor="username">موبایل</InputLabel>
                    <OutlinedInput
                      id="username"
                      type="text"
                      onChange={handleUsernameChange}
                      label="موبایل"
                      autoComplete="off"
                      placeholder="شماره موبایل را وارد کنید"
                      {...{
                        endAdornment: (
                          <InputAdornment position="start">
                            <Typography
                              variant="body1"
                              style={{
                                direction: "ltr",
                                color:
                                  mode === "light"
                                    ? colors.primary[500]
                                    : colors.secondary[500],
                              }}
                            >
                              +98
                            </Typography>
                          </InputAdornment>
                        ),
                      }}
                      inputProps={{
                        style: {
                          textAlign: "center",
                          direction: "ltr",
                          color:
                            mode === "light"
                              ? colors.primary[500]
                              : colors.secondary[500],
                        },
                        maxLength: 10,
                      }}
                    />
                    <FormHelperText>{usernameError}</FormHelperText>
                  </FormControl>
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
                      error={Boolean(passwordError)}
                      required
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    >
                      <InputLabel htmlFor="password">رمز عبور</InputLabel>
                      <OutlinedInput
                        value={password ?? ""}
                        onChange={handlePasswordChange}
                        autoComplete="off"
                        placeholder="رمز عبور را وارد کنید"
                        inputProps={{
                          style: { direction: "ltr", textAlign: "center" },
                        }}
                        type={showPassword ? "text" : "password"}
                        {...{
                          endAdornment: (
                            <InputAdornment position="start">
                              <IconButton
                                aria-label="toggle password visibility"
                                onClick={handleShowPassword}
                                edge="end"
                              >
                                {showPassword ? (
                                  <Visibility />
                                ) : (
                                  <VisibilityOff />
                                )}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                        label="رمز عبور"
                      />
                      {passwordError && (
                        <FormHelperText>{passwordError}</FormHelperText>
                      )}
                    </FormControl>
                  </CustomWidthTooltip>
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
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
                      value={passwordConfirm ?? ""}
                      onChange={handlePasswordConfirmChange}
                      autoComplete="off"
                      placeholder="تکرار رمز عبور را وارد کنید"
                      inputProps={{
                        style: { direction: "ltr", textAlign: "center" },
                      }}
                      type={showPasswordConfirm ? "text" : "password"}
                      {...{
                        endAdornment: (
                          <InputAdornment position="start">
                            <IconButton
                              aria-label="toggle password confirm visibility"
                              onClick={handleShowPasswordConfirm}
                              edge="end"
                            >
                              {showPasswordConfirm ? (
                                <Visibility />
                              ) : (
                                <VisibilityOff />
                              )}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                      label="تکرار رمز عبور"
                    />
                    {passwordConfirmError && (
                      <FormHelperText>{passwordConfirmError}</FormHelperText>
                    )}
                  </FormControl>
                </Grid>
                <Grid container>
                  <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                    <Stack direction="row" sx={{ alignItems: "center" }}>
                      <FormControlLabel
                        value="end"
                        control={
                          <Checkbox
                            size="small"
                            checked={privacy}
                            onChange={() => setPrivacy(!privacy)}
                            sx={{ p: 0, mr: 1 }}
                          />
                        }
                        label={
                          <div>
                            <Link
                              to={"/privacy"}
                              style={{
                                color:
                                  mode === "light"
                                    ? colors.primary[500]
                                    : colors.primary[300],
                              }}
                            >
                              قوانین و مقررات
                            </Link>
                            <Typography
                              variant="body2"
                              component="span"
                              color="text.primary"
                            >
                              &nbsp;را می‌پذیرم
                            </Typography>
                          </div>
                        }
                        labelPlacement="end"
                        sx={{
                          m: 0,
                          "& .MuiFormControlLabel-label": {
                            fontSize: "0.875rem", // اندازه کوچک‌تر فونت
                          },
                        }}
                      />
                    </Stack>
                  </Grid>
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    sx={{
                      borderRadius: 28,
                      minWidth: "170px",
                    }}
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
                  >
                    ثبت نام
                  </Button>
                </Grid>
              </Grid>
            </Container>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default Register;

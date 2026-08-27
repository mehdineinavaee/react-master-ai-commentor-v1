import { useContext, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { tokens } from "../../theme";
import AuthContext from "../../context/AuthContext";
import SettingsContext from "../../context/SettingsContext";
import { useSnackbarContext } from "../../context/SnackbarContext";
import useLogin from "../../hooks/useLogin";
import { handleValidationErrors } from "../../errors/HandleValidationErrors";
import formBoxStyle from "../../styles/formBoxStyle";
import {
  Container,
  IconButton,
  Stack,
  InputAdornment,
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
  OutlinedInput,
  FormHelperText,
} from "@mui/material";
import { LockOutlined, Visibility, VisibilityOff } from "@mui/icons-material";

const Login = () => {
  const { baseImageUrl, settings } = useContext(SettingsContext);
  const { login } = useContext(AuthContext);
  const { handleOpenSnackbar } = useSnackbarContext();
  const theme = useTheme();
  const mode = theme.palette.mode;
  const colors = tokens(mode);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const [remember, setRemember] = useState(
    JSON.parse(localStorage.getItem("remember")) ?? false,
  ); // JSON.parse important
  const [loadingLoginButton, setLoadingLoginButton] = useState(true);

  const {
    // values
    username,
    isPhoneDisabled,
    password,

    // error messages
    usernameError,
    passwordError,

    // setters if needed elsewhere
    setUsernameError,
    setPasswordError,

    // handlers
    handleUsernameChange,
    handlePasswordChange,
  } = useLogin();

  const handleLogin = async () => {
    setLoadingLoginButton(false);

    try {
      await login(countryId, username, password, remember);
      if (remember === true) {
        localStorage.setItem("remember", true);
      } else {
        localStorage.setItem("remember", false);
      }
    } catch (ex) {
      if (ex.response && ex.response?.status === 422) {
        const errors = ex.response.data.errors;
        const errorMapping = {
          country_id: setCountryIdError,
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
                  ورود به حساب کاربری
                </Typography>
              </Box>
              <Grid container spacing={2} sx={{ alignItems: "center" }}>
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
                      label="موبایل"
                      autoComplete="off"
                      placeholder="شماره موبایل را وارد کنید"
                      onChange={handleUsernameChange}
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
                  <FormControl
                    fullWidth
                    variant="outlined"
                    error={Boolean(passwordError)}
                    required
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
                              onClick={handleClickShowPassword}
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
                    <FormHelperText>{passwordError}</FormHelperText>
                  </FormControl>
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6, xl: 6 }}>
                  <Stack direction="row" sx={{ alignItems: "center" }}>
                    <FormControlLabel
                      value="end"
                      control={
                        <Checkbox
                          size="small"
                          checked={remember}
                          onChange={() => setRemember(!remember)}
                          sx={{ p: 0, mr: 1 }}
                        />
                      }
                      label={
                        <Typography variant="body2" color="text.primary">
                          مرا به خاطر بسپار
                        </Typography>
                      }
                      labelPlacement="end"
                      sx={{ m: 0 }}
                    />
                  </Stack>
                </Grid>
                <Grid
                  size={{ xs: 12, sm: 6, md: 6, lg: 6, xl: 6 }}
                  sx={{
                    display: "flex",
                    justifyContent: { xs: "flex-start", sm: "flex-end" },
                    alignItems: "center",
                  }}
                >
                  <Typography
                    variant="body2"
                    color="text.primary"
                    sx={{ cursor: "pointer" }}
                    onClick={() => {
                      navigate("/recovery-password");
                    }}
                  >
                    رمز عبور را فراموش کردم
                  </Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    sx={{
                      borderRadius: 28,
                    }}
                    loadingPosition="start"
                    loading={!loadingLoginButton}
                    disabled={!username || isPhoneDisabled || !password}
                    onClick={handleLogin}
                  >
                    ورود
                  </Button>
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                  <Stack direction="row" spacing={2}>
                    <Typography
                      variant="body1"
                      component="span"
                      color="text.primary"
                    >
                      هنوز ثبت نام نکرده‌اید؟ &nbsp;&nbsp;
                      <span
                        style={{
                          color:
                            mode === "light"
                              ? colors.primary[500]
                              : colors.primary[300],
                          cursor: "pointer",
                        }}
                        onClick={() => {
                          navigate("/register");
                        }}
                      >
                        ایجاد حساب کاربری
                      </span>
                    </Typography>
                  </Stack>
                </Grid>
              </Grid>
            </Container>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default Login;

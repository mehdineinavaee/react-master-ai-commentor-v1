import { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import useServices from "../../utils/useServices";
import { tokens } from "../../theme";
import SettingsContext from "../../context/SettingsContext";
import AuthContext from "../../context/AuthContext";
import { useSnackbarContext } from "../../context/SnackbarContext";
import { persian2english } from "../../components/ConvertDigits";
import formBoxStyle from "../../styles/formBoxStyle";
import {
  Container,
  Box,
  Button,
  Grid,
  useTheme,
  Avatar,
  Typography,
} from "@mui/material";
import { LockOutlined } from "@mui/icons-material";
import { MuiOtpInput } from "mui-one-time-password-input";
import otpInputStyle from "../../styles/otpInputStyle";

const ActiveAccount = () => {
  const { countryID: countryId } = useParams();
  const { username: username } = useParams();
  const { postMethod } = useServices();
  const theme = useTheme();
  const mode = theme.palette.mode;
  const colors = tokens(mode);
  const { accessTokenKey, refreshTokenKey, setAccessToken, setRefreshToken } =
    useContext(AuthContext);
  const { baseImageUrl, settings } = useContext(SettingsContext);
  const { newActiveCode, seconds, setSeconds } = useContext(AuthContext);
  const { handleOpenSnackbar } = useSnackbarContext();
  const [loadingUpdateButton, setLoadingUpdateButton] = useState(true);
  const [activeCode, setActiveCode] = useState("");

  const handleVerify = async () => {
    setLoadingUpdateButton(false);

    try {
      const obj = {
        country_id: countryId,
        username: username,
        active_code: activeCode,
      };

      const response = await postMethod("/account/active", obj);
      const data = await response?.data;

      if (data?.status === 200) {
        setAccessToken(data.access_token);
        setRefreshToken(data.refresh_token);
        localStorage.setItem(accessTokenKey, data.access_token);
        localStorage.setItem(refreshTokenKey, data.refresh_token);
      } else {
        alert("چیزی اشتباه پیش رفت!");
      }
    } catch (ex) {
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

  const handleActiveCodeChange = (newValue) => {
    if (preventLetters(newValue)) {
      setActiveCode(persian2english(newValue));
    } else {
      handleOpenSnackbar({
        severity: "error",
        message: "کد فعال سازی وارد شده اشتباه است",
      });
    }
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
                  فعال سازی حساب کاربری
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
                        onClick={() => newActiveCode(countryId, username)}
                      >
                        ارسال مجدد کد فعال‌سازی
                      </Typography>
                      {/* )} */}
                    </Typography>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                  <MuiOtpInput
                    length={4}
                    value={activeCode}
                    onChange={handleActiveCodeChange}
                    TextFieldsProps={otpInputStyle.textFieldsProps}
                    style={otpInputStyle.style}
                    autoFocus
                  />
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
                    disabled={!username || activeCode.length < 4}
                    onClick={handleVerify}
                  >
                    ثبت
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

export default ActiveAccount;

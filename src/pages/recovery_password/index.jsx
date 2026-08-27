import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import useServices from "../../utils/useServices";
import { tokens } from "../../theme";
import SettingsContext from "../../context/SettingsContext";
import { useSnackbarContext } from "../../context/SnackbarContext";
import useRecoveryPassword from "../../hooks/useRecoveryPassword";
import { handleValidationErrors } from "../../errors/HandleValidationErrors";
import formBoxStyle from "../../styles/formBoxStyle";
import {
  Container,
  Avatar,
  Box,
  Button,
  Grid,
  Typography,
  useTheme,
  FormControl,
  InputLabel,
  OutlinedInput,
  InputAdornment,
  FormHelperText,
} from "@mui/material";
import { LockReset } from "@mui/icons-material";

const RecoveryPassword = () => {
  const { baseImageUrl, settings } = useContext(SettingsContext);
  const { handleOpenSnackbar } = useSnackbarContext();
  const { postMethod } = useServices();
  const theme = useTheme();
  const mode = theme.palette.mode;
  const colors = tokens(mode);
  const navigate = useNavigate();
  const [loadingRecoveryButton, setLoadingRecoveryButton] = useState(true);

  const {
    // values
    username,
    isPhoneDisabled,

    // error messages
    usernameError,

    // setters if needed elsewhere
    setUsernameError,

    // handlers
    handleUsernameChange,
  } = useRecoveryPassword();

  const handleRecovery = async () => {
    setLoadingRecoveryButton(false);

    try {
      if (!countryId) {
        handleOpenSnackbar({
          severity: "warning",
          message: "شناسه کشور یافت نشد"
        });
        return;
      }

      const obj = {
        country_id: countryId,
        username: username, // 9191785593
      };
      const { data: response } = await postMethod(
        "/password/reset/request",
        obj,
      );
      // console.log(response);
      if (response?.status >= 200 && response?.status <= 206) {
        if (response.user === null) {
          handleOpenSnackbar({
            severity: "error",
            message: "کاربری با این شماره تماس یافت نشد"
          });
        } else {
          handleOpenSnackbar({ message: response.message });
          navigate("/recovery-password/" + countryId + "/" + username);
        }
      }
    } catch (ex) {
      // console.log(ex.response);
      if (ex.response && ex.response?.status === 422) {
        const errors = ex.response.data.errors;
        const errorMapping = {
          country_id: setCountryIdError,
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
                  <LockReset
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
                  بازیابی رمز عبور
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
                    <InputLabel htmlFor="username">{phone}</InputLabel>
                    <OutlinedInput
                      id="username"
                      type="text"
                      label={phone}
                      autoComplete="off"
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
                              +{isoCode}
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
                        maxLength: phoneNumberLength,
                      }}
                    />
                    <FormHelperText>{usernameError}</FormHelperText>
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
                    loading={!loadingRecoveryButton}
                    disabled={!countryId || !username || isPhoneDisabled}
                    onClick={handleRecovery}
                  >
                    ارسال رمز موقت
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

export default RecoveryPassword;

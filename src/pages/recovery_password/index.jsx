import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useSnackbarContext } from "../../context/SnackbarContext";

import useServices from "../../utils/useServices";
import useRecoveryPassword from "../../hooks/useRecoveryPassword";
import { handleValidationErrors } from "../../errors/HandleValidationErrors";

import AuthLayout from "../../layouts/auth/AuthLayout";
import AuthHeader from "../../layouts/auth/AuthHeader";
import AuthButton from "../../layouts/auth/AuthButton";

import {
  Box,
  FormControl,
  FormHelperText,
  Grid,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  Typography,
} from "@mui/material";

import { LockReset, PhoneAndroid } from "@mui/icons-material";

const RecoveryPassword = () => {
  const { handleOpenSnackbar } = useSnackbarContext();
  const { postMethod } = useServices();

  const navigate = useNavigate();

  const [loadingRecoveryButton, setLoadingRecoveryButton] = useState(true);

  const { username, usernameError, setUsernameError, handleUsernameChange } =
    useRecoveryPassword();

  const handleRecovery = async () => {
    setLoadingRecoveryButton(false);

    try {
      const obj = {
        username,
      };

      const { data: response } = await postMethod(
        "/password/recovery/request",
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
    <AuthLayout>
      {/* ========================================
        HEADER
      ======================================== */}

      <AuthHeader
        icon={<LockReset sx={{ fontSize: 34 }} />}
        title="بازیابی رمز عبور"
      />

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
            <AuthButton
              loading={!loadingRecoveryButton}
              disabled={!username}
              onClick={handleRecovery}
            >
              ارسال رمز موقت
            </AuthButton>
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
    </AuthLayout>
  );
};

export default RecoveryPassword;

import {
  FormControl,
  FormHelperText,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  Typography,
} from "@mui/material";

import { PhoneAndroid } from "@mui/icons-material";

const MobileInput = ({
  id,
  label = "شماره موبایل",
  value,
  error,
  onChange,

  placeholder = "9999999999",

  autoComplete = "tel",

  maxLength = 10,

  required = true,

  disabled = false,

  sx = {},
}) => {
  return (
    <FormControl
      fullWidth
      variant="outlined"
      error={Boolean(error)}
      required={required}
      disabled={disabled}
    >
      {/* =====================================================
        LABEL
      ===================================================== */}

      <InputLabel htmlFor={id}>{label}</InputLabel>

      {/* =====================================================
        INPUT
      ===================================================== */}

      <OutlinedInput
        id={id}
        type="tel"
        label={label}
        autoComplete={autoComplete}
        placeholder={placeholder}
        onChange={onChange}
        value={value ?? ""}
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
          maxLength,

          inputMode: "numeric",

          style: {
            direction: "ltr",
            textAlign: "center",
          },
        }}
        sx={{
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

          ...sx,
        }}
      />

      {/* =====================================================
        ERROR
      ===================================================== */}

      {error && <FormHelperText>{error}</FormHelperText>}
    </FormControl>
  );
};

export default MobileInput;

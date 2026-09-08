import { useState } from "react";

import {
  FormControl,
  FormHelperText,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
} from "@mui/material";

import { LockOutlined, Visibility, VisibilityOff } from "@mui/icons-material";

const PasswordInput = ({
  id,
  label,
  value,
  error,
  onChange,

  placeholder,

  autoComplete = "current-password",

  maxLength = 30,

  required = true,

  disabled = false,

  onFocus,
  onBlur,

  showIcon = true,

  sx = {},
}) => {
  const [showPassword, setShowPassword] = useState(false);

  // =========================================================
  // TOGGLE VISIBILITY
  // =========================================================

  const handleToggleVisibility = () => {
    setShowPassword((show) => !show);
  };

  return (
    <FormControl
      fullWidth
      variant="outlined"
      error={Boolean(error)}
      required={required}
      disabled={disabled}
      onFocus={onFocus}
      onBlur={onBlur}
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
        value={value ?? ""}
        onChange={onChange}
        autoComplete={autoComplete}
        placeholder={placeholder ?? label}
        type={showPassword ? "text" : "password"}
        label={label}
        startAdornment={
          showIcon ? (
            <InputAdornment position="end">
              <LockOutlined
                sx={{
                  color: "text.secondary",
                  fontSize: 21,
                }}
              />
            </InputAdornment>
          ) : null
        }
        endAdornment={
          <InputAdornment position="start">
            <IconButton
              aria-label={
                showPassword ? `مخفی کردن ${label}` : `نمایش ${label}`
              }
              onClick={handleToggleVisibility}
              edge="end"
              disabled={disabled}
              sx={{
                borderRadius: 2,
              }}
            >
              {showPassword ? <VisibilityOff /> : <Visibility />}
            </IconButton>
          </InputAdornment>
        }
        inputProps={{
          maxLength,

          inputMode: "text",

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

export default PasswordInput;

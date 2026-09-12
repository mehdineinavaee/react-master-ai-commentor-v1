import {
  Box,
  Button,
  Card,
  CardContent,
  FormControl,
  FormHelperText,
  Grid,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import {
  BadgeOutlined,
  HomeOutlined,
  LocationOnOutlined,
  MarkunreadMailboxOutlined,
  PersonOutlineOutlined,
  SaveOutlined,
} from "@mui/icons-material";

const softCardSx = {
  border: "1px solid",
  borderColor: "divider",
  borderRadius: 4,
  backgroundColor: "background.paper",
  boxShadow: (theme) =>
    theme.palette.mode === "light"
      ? "0 10px 35px rgba(0, 0, 0, 0.045)"
      : "0 10px 35px rgba(0, 0, 0, 0.22)",
  overflow: "hidden",
};

const inputSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2.5,
    backgroundColor: "background.paper",
    transition: "box-shadow .2s ease, border-color .2s ease",

    "&:hover": {
      boxShadow: "0 4px 15px rgba(0,0,0,.04)",
    },

    "&.Mui-focused": {
      boxShadow: "0 5px 20px rgba(0,0,0,.06)",
    },
  },

  "& .MuiInputLabel-root": {
    fontWeight: 500,
  },

  "& .MuiOutlinedInput-input": {
    textAlign: "center",
  },
};

const selectSx = {
  borderRadius: 2.5,
  backgroundColor: "background.paper",
  transition: "box-shadow .2s ease, border-color .2s ease",

  "&:hover": {
    boxShadow: "0 4px 15px rgba(0,0,0,.04)",
  },

  "&.Mui-focused": {
    boxShadow: "0 5px 20px rgba(0,0,0,.06)",
  },

  "& .MuiSelect-select": {
    textAlign: "center",
  },
};

const sectionIconSx = {
  width: 44,
  height: 44,
  borderRadius: 2.5,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  bgcolor: "primary.main",
  color: "primary.contrastText",
  flexShrink: 0,
};

const ProfileForm = ({
  firstName,
  firstNameError,
  lastName,
  lastNameError,
  province,
  provinceError,
  city,
  cityError,
  address,
  addressError,
  zipCode,
  zipCodeError,
  cities,
  citiesLoading,
  allProvinces,
  isUpdating,
  onFirstNameChange,
  onLastNameChange,
  onProvinceChange,
  onCityChange,
  onAddressChange,
  onZipCodeChange,
  onUpdate,
}) => {
  const isProvinceLoading = allProvinces?.loading;

  const isSubmitDisabled =
    !firstName ||
    !lastName ||
    !province ||
    !city ||
    !address ||
    zipCode.length !== 10;

  return (
    <>
      {/* =====================================================
          Personal Information
      ====================================================== */}

      <Card
        sx={{
          ...softCardSx,
          mb: 3,
        }}
      >
        <CardContent
          sx={{
            p: {
              xs: 2.5,
              sm: 3,
              md: 3.5,
            },
          }}
        >
          <SectionHeader
            icon={<BadgeOutlined />}
            title="اطلاعات شخصی"
            description="اطلاعات هویتی خود را وارد کنید."
          />

          <Grid container spacing={2.5}>
            <Grid
              size={{
                xs: 12,
                sm: 6,
              }}
            >
              <TextField
                value={firstName}
                onChange={onFirstNameChange}
                required
                fullWidth
                label="نام"
                placeholder="نام"
                error={Boolean(firstNameError)}
                helperText={firstNameError}
                autoComplete="off"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonOutlineOutlined fontSize="small" />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={inputSx}
              />
            </Grid>

            <Grid
              size={{
                xs: 12,
                sm: 6,
              }}
            >
              <TextField
                value={lastName}
                onChange={onLastNameChange}
                required
                fullWidth
                label="نام خانوادگی"
                placeholder="نام خانوادگی"
                error={Boolean(lastNameError)}
                helperText={lastNameError}
                autoComplete="off"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <BadgeOutlined fontSize="small" />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={inputSx}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* =====================================================
          Location
      ====================================================== */}

      <Card
        sx={{
          ...softCardSx,
          mb: 3,
        }}
      >
        <CardContent
          sx={{
            p: {
              xs: 2.5,
              sm: 3,
              md: 3.5,
            },
          }}
        >
          <SectionHeader
            icon={<LocationOnOutlined />}
            title="اطلاعات محل سکونت"
            description="اطلاعات محل سکونت خود را بنویسید."
          />

          <Grid container spacing={2.5}>
            {/* Province */}

            <Grid
              size={{
                xs: 12,
                md: 4,
              }}
            >
              <FormControl required fullWidth error={Boolean(provinceError)}>
                <InputLabel id="province-label">استان</InputLabel>

                <Select
                  labelId="province-label"
                  value={
                    allProvinces?.data?.some(
                      (item) => String(item.id) === String(province),
                    )
                      ? String(province)
                      : ""
                  }
                  label="استان"
                  onChange={onProvinceChange}
                  disabled={isProvinceLoading}
                  sx={selectSx}
                >
                  {isProvinceLoading ? (
                    <MenuItem value="" disabled>
                      در حال دریافت استان‌ها...
                    </MenuItem>
                  ) : (
                    allProvinces?.data?.map((item) => (
                      <MenuItem key={item.id} value={String(item.id)}>
                        {item.name}
                      </MenuItem>
                    ))
                  )}
                </Select>

                <FormHelperText>{provinceError}</FormHelperText>
              </FormControl>
            </Grid>

            {/* City */}

            <Grid
              size={{
                xs: 12,
                md: 4,
              }}
            >
              <FormControl
                required
                fullWidth
                disabled={!province || citiesLoading}
                error={Boolean(cityError)}
              >
                <InputLabel id="city-label">شهر</InputLabel>

                <Select
                  labelId="city-label"
                  value={
                    cities?.some((item) => String(item.id) === String(city))
                      ? String(city)
                      : ""
                  }
                  label="شهر"
                  onChange={onCityChange}
                  sx={selectSx}
                >
                  {citiesLoading ? (
                    <MenuItem value="" disabled>
                      در حال دریافت شهرها...
                    </MenuItem>
                  ) : (
                    cities?.map((item) => (
                      <MenuItem key={item.id} value={String(item.id)}>
                        {item.name}
                      </MenuItem>
                    ))
                  )}
                </Select>

                <FormHelperText
                  sx={{
                    lineHeight: 1.8,
                    textAlign: "justify",
                  }}
                >
                  {cityError ||
                    "چنانچه شهر محل سکونت موجود نباشد، آن را در بخش آدرس بنویسید."}
                </FormHelperText>
              </FormControl>
            </Grid>

            {/* Zip Code */}

            <Grid
              size={{
                xs: 12,
                md: 4,
              }}
            >
              <TextField
                value={zipCode}
                onChange={onZipCodeChange}
                required
                fullWidth
                label="کد پستی"
                placeholder="کد پستی 10 رقمی"
                error={Boolean(zipCodeError)}
                helperText={zipCodeError}
                autoComplete="off"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <MarkunreadMailboxOutlined fontSize="small" />
                      </InputAdornment>
                    ),
                  },

                  htmlInput: {
                    maxLength: 10,
                    inputMode: "numeric",
                  },
                }}
                sx={inputSx}
              />
            </Grid>

            {/* Address */}

            <Grid
              size={{
                xs: 12,
                md: 12,
              }}
            >
              <TextField
                value={address}
                onChange={onAddressChange}
                required
                fullWidth
                label="آدرس"
                placeholder="آدرس کامل محل سکونت"
                error={Boolean(addressError)}
                helperText={addressError}
                autoComplete="off"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment
                        position="start"
                        sx={{
                          alignSelf: "flex-start",
                          mt: 1.5,
                        }}
                      >
                        <HomeOutlined fontSize="small" />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={inputSx}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* =====================================================
          Save
      ====================================================== */}

      <Card sx={softCardSx}>
        <CardContent
          sx={{
            p: {
              xs: 2.5,
              sm: 3,
            },
          }}
        >
          <Stack
            direction={{
              xs: "column",
              sm: "row",
            }}
            spacing={2}
            sx={{
              alignItems: {
                xs: "stretch",
                sm: "center",
              },
              justifyContent: "space-between",
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontWeight: 800,
                  mb: 0.5,
                }}
              >
                ثبت اطلاعات
              </Typography>

              <Typography variant="body2" color="text.secondary">
                اطلاعات وارد شده را ذخیره کنید.
              </Typography>
            </Box>

            <Button
              variant="contained"
              size="large"
              loading={isUpdating}
              loadingPosition="start"
              disabled={isSubmitDisabled || isUpdating}
              startIcon={<SaveOutlined />}
              onClick={onUpdate}
              sx={{
                minWidth: {
                  xs: "100%",
                  sm: 180,
                },
                borderRadius: 2.5,
                py: 1.3,
                fontWeight: 800,
                boxShadow: "0 8px 20px rgba(0,0,0,.10)",
              }}
            >
              ثبت اطلاعات
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </>
  );
};

const SectionHeader = ({ icon, title, description }) => {
  return (
    <Stack
      direction="row"
      spacing={1.5}
      sx={{
        mb: 3,
        alignItems: "center",
      }}
    >
      <Box sx={sectionIconSx}>{icon}</Box>

      <Box>
        <Typography
          sx={{
            fontWeight: 800,
            fontSize: "1.05rem",
          }}
        >
          {title}
        </Typography>

        <Typography variant="caption" color="text.secondary">
          {description}
        </Typography>
      </Box>
    </Stack>
  );
};

export default ProfileForm;

import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Cropper from "react-easy-crop";

import useServices from "../../utils/useServices";
import AuthContext from "../../context/AuthContext";
import ProvinceContext from "../../context/ProvinceContext";
import { useSnackbarContext } from "../../context/SnackbarContext";
import UploadProgressBar from "../../components/UploadProgressBar";
import { persian2english } from "../../components/ConvertDigits";
import { handleValidationErrors } from "../../errors/HandleValidationErrors";

import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  FormHelperText,
  Grid,
  IconButton,
  InputAdornment,
  InputLabel,
  LinearProgress,
  MenuItem,
  Select,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  CameraAltOutlined,
  Close,
  EditOutlined,
  LocationOnOutlined,
  PersonOutlineOutlined,
  SaveOutlined,
  BadgeOutlined,
  HomeOutlined,
  MarkunreadMailboxOutlined,
  ZoomInOutlined,
  ZoomOutOutlined,
  CheckCircleOutlined,
} from "@mui/icons-material";

const Profile = () => {
  const { user, updateUser } = useContext(AuthContext);
  const { getAllProvinces, allProvinces } = useContext(ProvinceContext);

  const { getMethod, postMethod, uploadPostMethod } = useServices();

  const { handleOpenSnackbar } = useSnackbarContext();

  const fileInputRef = useRef(null);

  // =========================================================
  // Loading
  // =========================================================

  const [loadingUpdateButton, setLoadingUpdateButton] = useState(true);

  const [loadingProfileButton, setLoadingProfileButton] = useState(true);

  // =========================================================
  // Image / Crop
  // =========================================================

  const [preview, setPreview] = useState(null);
  const [cropOpen, setCropOpen] = useState(false);

  const [crop, setCrop] = useState({
    x: 0,
    y: 0,
  });

  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  // =========================================================
  // Form
  // =========================================================

  const [firstName, setFirstName] = useState("");
  const [firstNameError, setFirstNameError] = useState("");

  const [lastName, setLastName] = useState("");
  const [lastNameError, setLastNameError] = useState("");

  const [province, setProvince] = useState("");
  const [provinceError, setProvinceError] = useState("");

  const [citiesLoading, setCitiesLoading] = useState(true);
  const [cities, setCities] = useState([]);

  const [city, setCity] = useState("");
  const [cityError, setCityError] = useState("");

  const [address, setAddress] = useState("");
  const [addressError, setAddressError] = useState("");

  const [zipCode, setZipCode] = useState("");
  const [zipCodeError, setZipCodeError] = useState("");

  // =========================================================
  // Fill Form
  // =========================================================

  const fillProfileItems = useCallback(() => {
    const profile = user?.profile;

    setFirstName(user?.first_name ?? "");
    setLastName(user?.last_name ?? "");

    setProvince(profile?.province_id ?? "");
    setCity(profile?.city_id ?? "");

    setAddress(profile?.address ?? "");
    setZipCode(profile?.zip_code ?? "");

    setFirstNameError("");
    setLastNameError("");
    setProvinceError("");
    setCityError("");
    setAddressError("");
    setZipCodeError("");
  }, [user]);

  // =========================================================
  // Cities
  // =========================================================

  useEffect(() => {
    let cancelled = false;

    const loadCities = async () => {
      if (!province) {
        setCities([]);
        setCity("");
        setCitiesLoading(false);
        return;
      }

      setCitiesLoading(true);

      try {
        const { data } = await getMethod(`/provinces/${province}/cities`);

        const provinceCities = Array.isArray(data?.cities) ? data.cities : [];

        if (cancelled) return;

        setCities(provinceCities);

        // مرکز استان را به صورت پیش‌فرض انتخاب کن
        const capitalCityId = data?.capital?.id;

        if (capitalCityId) {
          const capitalExists = provinceCities.some(
            (item) => String(item.id) === String(capitalCityId),
          );

          if (capitalExists) {
            setCity(capitalCityId);
          } else {
            setCity("");
          }
        } else {
          setCity("");
        }
      } catch (ex) {
        console.error("Error loading cities:", ex);

        if (!cancelled) {
          setCities([]);
          setCity("");
        }
      } finally {
        if (!cancelled) {
          setCitiesLoading(false);
        }
      }
    };

    loadCities();

    return () => {
      cancelled = true;
    };
  }, [province, getMethod]);

  // =========================================================
  // Initial Data
  // =========================================================

  useEffect(() => {
    getAllProvinces();
  }, [getAllProvinces]);

  useEffect(() => {
    if (user) {
      fillProfileItems();
    }
  }, [user, fillProfileItems]);

  // =========================================================
  // Current Profile Image
  // =========================================================

  const currentProfileImage =
    user?.profile_url ||
    user?.profile ||
    user?.avatar ||
    user?.profile_image ||
    null;

  // =========================================================
  // Profile Completion
  // =========================================================

  const profileCompletion = useMemo(() => {
    const fields = [
      firstName,
      lastName,
      province,
      city,
      address,
      zipCode,
      currentProfileImage,
    ];

    const completed = fields.filter(Boolean).length;

    return Math.round((completed / fields.length) * 100);
  }, [
    firstName,
    lastName,
    province,
    city,
    address,
    zipCode,
    currentProfileImage,
  ]);

  // =========================================================
  // File Picker
  // =========================================================

  const handleOpenFilePicker = () => {
    fileInputRef.current?.click();
  };

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      handleOpenSnackbar({
        severity: "error",
        message: "لطفاً یک فایل تصویری انتخاب کنید",
      });

      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setPreview(reader.result);

      setCrop({
        x: 0,
        y: 0,
      });

      setZoom(1);
      setCroppedAreaPixels(null);
      setCropOpen(true);
    };

    reader.readAsDataURL(file);
  };

  // =========================================================
  // Crop
  // =========================================================

  const onCropComplete = (_, croppedAreaPixelsValue) => {
    setCroppedAreaPixels(croppedAreaPixelsValue);
  };

  const handleCloseCropper = () => {
    if (!loadingProfileButton) return;

    setCropOpen(false);
    setPreview(null);

    setCrop({
      x: 0,
      y: 0,
    });

    setZoom(1);
    setCroppedAreaPixels(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = null;
    }
  };

  const handleProfile = async () => {
    if (!croppedAreaPixels || !preview) return;

    setLoadingProfileButton(false);

    try {
      const croppedImageBlob = await getCroppedImg(preview, croppedAreaPixels);

      const formData = new FormData();

      formData.append("profile", croppedImageBlob, "profile.jpg");

      const { data: response } = await uploadPostMethod("/profile", formData);

      updateUser(response);

      if (response) {
        handleOpenSnackbar({
          message: "تصویر پروفایل با موفقیت تغییر کرد",
        });
      }

      setCropOpen(false);
      setPreview(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = null;
      }
    } catch (ex) {
      console.error(ex);

      handleOpenSnackbar({
        severity: "error",
        message: ex?.response?.data?.message || "خطا در تغییر تصویر پروفایل",
      });
    } finally {
      setLoadingProfileButton(true);
    }
  };

  // =========================================================
  // Form Handlers
  // =========================================================

  const handleFirstNameChange = (e) => {
    const value = e.target.value;

    const persianLettersOnly = /^[\u0600-\u06FF\s]*$/;

    if (!persianLettersOnly.test(value)) return;

    setFirstName(value);

    setFirstNameError(value.length === 0 ? "تکمیل گزینه نام الزامی است" : "");
  };

  const handleLastNameChange = (e) => {
    const value = e.target.value;

    const persianLettersOnly = /^[\u0600-\u06FF\s]*$/;

    if (!persianLettersOnly.test(value)) return;

    setLastName(value);

    setLastNameError(
      value.length === 0 ? "تکمیل گزینه نام خانوادگی الزامی است" : "",
    );
  };

  const handleProvinceChange = (e) => {
    const value = e.target.value;

    setProvince(value);
    setCity("");

    setProvinceError(!value ? "تکمیل گزینه استان الزامی است" : "");
  };

  const handleCityChange = (e) => {
    const value = e.target.value;

    setCity(value);

    setCityError(!value ? "تکمیل گزینه شهر الزامی است" : "");
  };

  const handleAddressChange = (e) => {
    const value = e.target.value;

    setAddress(value);

    setAddressError(!value ? "تکمیل گزینه آدرس الزامی است" : "");
  };

  const handleZipCodeChange = (e) => {
    const value = persian2english(e.target.value);

    setZipCode(value);

    setZipCodeError(!value ? "تکمیل گزینه کد پستی الزامی است" : "");
  };

  // =========================================================
  // Update
  // =========================================================

  const handleUpdate = async () => {
    setLoadingUpdateButton(false);

    try {
      const obj = {
        first_name: firstName,
        last_name: lastName,
        province_id: province,
        city_id: city,
        address,
        zip_code: zipCode,
      };

      const { data: response } = await postMethod("/users/update", obj);

      if (!response?.user) {
        throw new Error("اطلاعات کاربر در پاسخ سرور وجود ندارد.");
      }

      updateUser(response.user);

      if (response) {
        handleOpenSnackbar({
          message: "مشخصات کاربر با موفقیت ثبت شد",
        });
      }
    } catch (ex) {
      if (ex?.response?.status === 422) {
        const errors = ex.response.data.errors;

        const errorMapping = {
          first_name: setFirstNameError,
          last_name: setLastNameError,
          address: setAddressError,
          zip_code: setZipCodeError,
        };

        handleValidationErrors(errors, errorMapping);
      }
    } finally {
      setLoadingUpdateButton(true);
    }
  };

  // =========================================================
  // Shared Styles
  // =========================================================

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

    // وسط‌چین کردن متن داخل Input
    "& .MuiOutlinedInput-input": {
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

  // =========================================================
  // Render
  // =========================================================

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 1600,
        mx: "auto",
        direction: "ltr",
        pb: 4,
      }}
    >
      {/* =====================================================
          Main Layout
      ====================================================== */}

      <Grid container spacing={3} sx={{ alignItems: "flex-start" }}>
        {/* ===================================================
            PROFILE SUMMARY
        ==================================================== */}

        <Grid
          size={{
            xs: 12,
            md: 4,
            lg: 3,
          }}
        >
          <Card sx={softCardSx}>
            <CardContent
              sx={{
                p: {
                  xs: 3,
                  sm: 3.5,
                },
              }}
            >
              <Stack spacing={2} sx={{ alignItems: "center" }}>
                {/* Avatar */}

                <Box
                  sx={{
                    position: "relative",
                  }}
                >
                  <Avatar
                    src={currentProfileImage || undefined}
                    alt={`${firstName} ${lastName}`}
                    sx={{
                      width: {
                        xs: 120,
                        sm: 145,
                      },

                      height: {
                        xs: 120,
                        sm: 145,
                      },

                      fontSize: "2.5rem",
                      fontWeight: 800,

                      bgcolor: "primary.main",
                      color: "primary.contrastText",

                      border: "5px solid",
                      borderColor: "background.paper",

                      boxShadow: (theme) =>
                        theme.palette.mode === "light"
                          ? "0 12px 35px rgba(0,0,0,.10)"
                          : "0 12px 35px rgba(0,0,0,.35)",
                    }}
                  >
                    {!currentProfileImage && firstName?.charAt(0)}
                  </Avatar>

                  <Tooltip title="تغییر تصویر">
                    <IconButton
                      onClick={handleOpenFilePicker}
                      sx={{
                        position: "absolute",
                        bottom: 3,
                        left: 3,

                        width: 40,
                        height: 40,

                        bgcolor: "background.paper",

                        color: "primary.main",

                        border: "2px solid",
                        borderColor: "divider",

                        boxShadow: "0 5px 15px rgba(0,0,0,.12)",

                        "&:hover": {
                          bgcolor: "primary.main",
                          color: "primary.contrastText",
                        },
                      }}
                    >
                      <CameraAltOutlined fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>

                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  style={{ display: "none" }}
                  onChange={handleImageSelect}
                />

                {/* Name */}

                <Box
                  sx={{
                    textAlign: "center",
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 800,
                    }}
                  >
                    {firstName || "نام"} {lastName || "کاربر"}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mt: 0.5,
                    }}
                  >
                    {user?.role?.name || user?.role_name || "کاربر سیستم"}
                  </Typography>
                </Box>

                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<EditOutlined />}
                  onClick={handleOpenFilePicker}
                  sx={{
                    borderRadius: 2.5,
                    py: 1.1,
                    fontWeight: 700,
                  }}
                >
                  ویرایش تصویر
                </Button>
              </Stack>

              <Divider sx={{ my: 3 }} />

              {/* Completion */}

              <Box>
                <Stack
                  direction="row"
                  sx={{
                    mb: 1,
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    تکمیل پروفایل
                  </Typography>

                  <Typography
                    variant="body2"
                    color="primary.main"
                    sx={{
                      fontWeight: 800,
                    }}
                  >
                    {profileCompletion}%
                  </Typography>
                </Stack>

                <LinearProgress
                  variant="determinate"
                  value={profileCompletion}
                  sx={{
                    height: 8,
                    borderRadius: 10,

                    bgcolor: "action.hover",

                    "& .MuiLinearProgress-bar": {
                      borderRadius: 10,
                    },
                  }}
                />
              </Box>

              <Divider sx={{ my: 3 }} />

              {/* Account info */}

              <Stack spacing={2}>
                <Stack
                  direction="row"
                  spacing={1.5}
                  sx={{ alignItems: "center" }}
                >
                  <Box
                    sx={{
                      width: 38,
                      height: 38,
                      borderRadius: 2,

                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",

                      bgcolor: "action.hover",

                      color: "primary.main",
                    }}
                  >
                    <PersonOutlineOutlined fontSize="small" />
                  </Box>

                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      نام کامل
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 700,
                      }}
                    >
                      {firstName || "-"} {lastName || ""}
                    </Typography>
                  </Box>
                </Stack>

                <Stack
                  direction="row"
                  spacing={1.5}
                  sx={{ alignItems: "center" }}
                >
                  <Box
                    sx={{
                      width: 38,
                      height: 38,
                      borderRadius: 2,

                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",

                      bgcolor: "action.hover",

                      color: "primary.main",
                    }}
                  >
                    <LocationOnOutlined fontSize="small" />
                  </Box>

                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      شهر
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 700,
                      }}
                    >
                      {cities?.find((item) => String(item.id) === String(city))
                        ?.name || "-"}
                    </Typography>
                  </Box>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* ===================================================
            FORM
        ==================================================== */}

        <Grid
          size={{
            xs: 12,
            md: 8,
            lg: 9,
          }}
        >
          {/* =================================================
              Personal Information
          ================================================== */}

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
              <Stack
                direction="row"
                spacing={1.5}
                sx={{ mb: 3, alignItems: "center" }}
              >
                <Box sx={sectionIconSx}>
                  <BadgeOutlined />
                </Box>

                <Box>
                  <Typography
                    sx={{
                      fontWeight: 800,
                      fontSize: "1.05rem",
                    }}
                  >
                    اطلاعات شخصی
                  </Typography>

                  <Typography variant="caption" color="text.secondary">
                    اطلاعات هویتی خود را وارد کنید.
                  </Typography>
                </Box>
              </Stack>

              <Grid container spacing={2.5}>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                  }}
                >
                  <TextField
                    value={firstName}
                    onChange={handleFirstNameChange}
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
                    onChange={handleLastNameChange}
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

          {/* =================================================
            Location
          ================================================== */}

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
              <Stack
                direction="row"
                spacing={1.5}
                sx={{ mb: 3, alignItems: "center" }}
              >
                <Box sx={sectionIconSx}>
                  <LocationOnOutlined />
                </Box>

                <Box>
                  <Typography
                    sx={{
                      fontWeight: 800,
                      fontSize: "1.05rem",
                    }}
                  >
                    اطلاعات محل سکونت
                  </Typography>

                  <Typography variant="caption" color="text.secondary">
                    اطلاعات محل سکونت خود را مشخص کنید.
                  </Typography>
                </Box>
              </Stack>

              <Grid container spacing={2.5}>
                {/* Province */}

                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                  }}
                >
                  <FormControl
                    required
                    fullWidth
                    error={Boolean(provinceError)}
                  >
                    <InputLabel id="province-label">استان</InputLabel>

                    {allProvinces?.loading ? (
                      <Select
                        value=""
                        label="استان"
                        disabled
                        sx={{
                          borderRadius: 2.5,
                        }}
                      >
                        <MenuItem value="">
                          <CircularProgress size={20} />
                        </MenuItem>
                      </Select>
                    ) : (
                      <Select
                        labelId="province-label"
                        value={
                          allProvinces?.data?.some(
                            (item) => String(item.id) === String(province),
                          )
                            ? province
                            : ""
                        }
                        label="استان"
                        onChange={handleProvinceChange}
                        sx={{
                          borderRadius: 2.5,
                        }}
                      >
                        {allProvinces?.data?.map((item) => (
                          <MenuItem key={item.id} value={item.id}>
                            {item.name}
                          </MenuItem>
                        ))}
                      </Select>
                    )}

                    <FormHelperText>{provinceError}</FormHelperText>
                  </FormControl>
                </Grid>

                {/* City */}

                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                  }}
                >
                  <FormControl
                    required
                    fullWidth
                    disabled={!province}
                    error={Boolean(cityError)}
                  >
                    <InputLabel id="city-label">شهر</InputLabel>

                    {citiesLoading ? (
                      <Select
                        value=""
                        label="شهر"
                        disabled
                        sx={{
                          borderRadius: 2.5,
                        }}
                      >
                        <MenuItem value="">
                          <CircularProgress size={20} />
                        </MenuItem>
                      </Select>
                    ) : (
                      <Select
                        labelId="city-label"
                        value={
                          cities?.some(
                            (item) => String(item.id) === String(city),
                          )
                            ? city
                            : ""
                        }
                        label="شهر"
                        onChange={handleCityChange}
                        sx={{
                          borderRadius: 2.5,
                        }}
                      >
                        {cities?.map((item) => (
                          <MenuItem key={item.id} value={item.id}>
                            {item.name}
                          </MenuItem>
                        ))}
                      </Select>
                    )}

                    <FormHelperText
                      sx={{
                        lineHeight: 1.8,
                      }}
                    >
                      {cityError ||
                        "چنانچه شهر مورد نظر در لیست نباشد، آن را در بخش آدرس بنویسید."}
                    </FormHelperText>
                  </FormControl>
                </Grid>

                {/* Address */}

                <Grid
                  size={{
                    xs: 12,
                    md: 8,
                  }}
                >
                  <TextField
                    value={address}
                    onChange={handleAddressChange}
                    required
                    fullWidth
                    label="آدرس"
                    placeholder="آدرس کامل محل سکونت را وارد کنید"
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

                {/* Zip Code */}

                <Grid
                  size={{
                    xs: 12,
                    md: 4,
                  }}
                >
                  <TextField
                    value={zipCode}
                    onChange={handleZipCodeChange}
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
              </Grid>
            </CardContent>
          </Card>

          {/* =================================================
              Save Card
          ================================================== */}

          <Card
            sx={{
              ...softCardSx,

              backgroundColor: "background.paper",
            }}
          >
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
                  loadingPosition="start"
                  loading={!loadingUpdateButton}
                  disabled={
                    !firstName ||
                    !lastName ||
                    !province ||
                    !city ||
                    !address ||
                    !zipCode
                  }
                  startIcon={<SaveOutlined />}
                  onClick={handleUpdate}
                  sx={{
                    minWidth: {
                      xs: "100%",
                      sm: 180,
                    },

                    borderRadius: 2.5,
                    py: 1.3,

                    fontWeight: 800,

                    boxShadow: "0 8px 20px rgba(0,0,0,.10)",

                    "&:hover": {
                      boxShadow: "0 10px 25px rgba(0,0,0,.15)",
                    },
                  }}
                >
                  ثبت اطلاعات
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* =====================================================
          Cropper Dialog
      ====================================================== */}

      <Dialog
        open={cropOpen}
        onClose={handleCloseCropper}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            borderRadius: 4,
            overflow: "hidden",
            direction: "rtl",
          },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontWeight: 800,
          }}
        >
          ویرایش تصویر پروفایل
          <IconButton
            onClick={handleCloseCropper}
            disabled={!loadingProfileButton}
          >
            <Close />
          </IconButton>
        </DialogTitle>

        <DialogContent
          sx={{
            p: 0,
            bgcolor: "background.default",
          }}
        >
          <Box
            sx={{
              position: "relative",
              width: "100%",

              height: {
                xs: 340,
                sm: 450,
              },

              bgcolor: "common.black",
            }}
          >
            {preview && (
              <Cropper
                image={preview}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
                objectFit="horizontal-cover"
              />
            )}
          </Box>
        </DialogContent>

        <DialogActions
          sx={{
            p: 2.5,
            flexDirection: "column",
            alignItems: "stretch",
            gap: 2,
          }}
        >
          {/* Zoom */}

          <Stack
            direction="row"
            spacing={1}
            sx={{ px: 1, alignItems: "center" }}
          >
            <ZoomOutOutlined fontSize="small" />

            <Box sx={{ flex: 1 }}>
              <input
                type="range"
                min={1}
                max={3}
                step={0.1}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                style={{
                  width: "100%",
                  cursor: "pointer",
                }}
              />
            </Box>

            <ZoomInOutlined fontSize="small" />
          </Stack>

          <Stack
            direction={{
              xs: "column",
              sm: "row",
            }}
            spacing={1.5}
          >
            <Button
              variant="contained"
              fullWidth
              loadingPosition="start"
              loading={!loadingProfileButton}
              disabled={!preview || !croppedAreaPixels}
              startIcon={<CheckCircleOutlined />}
              onClick={handleProfile}
              sx={{
                borderRadius: 2.5,
                py: 1.25,
                fontWeight: 800,
              }}
            >
              ذخیره تصویر
            </Button>

            <Button
              variant="outlined"
              fullWidth
              disabled={!loadingProfileButton}
              startIcon={<Close />}
              onClick={handleCloseCropper}
              sx={{
                borderRadius: 2.5,
                py: 1.25,
                fontWeight: 700,
              }}
            >
              انصراف
            </Button>
          </Stack>

          <Box sx={{ width: "100%" }}>
            <UploadProgressBar />
          </Box>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Profile;

// utils/cropImage.js
export const getCroppedImg = (imageSrc, pixelCrop) => {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.src = imageSrc;
    image.crossOrigin = "anonymous";
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = pixelCrop.width;
      canvas.height = pixelCrop.height;
      const ctx = canvas.getContext("2d");

      ctx.drawImage(
        image,
        pixelCrop.x,
        pixelCrop.y,
        pixelCrop.width,
        pixelCrop.height,
        0,
        0,
        pixelCrop.width,
        pixelCrop.height,
      );

      canvas.toBlob((blob) => {
        resolve(blob);
      }, "image/jpeg");
    };
    image.onerror = (error) => reject(error);
  });
};

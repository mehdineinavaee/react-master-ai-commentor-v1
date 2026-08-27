import { useContext, useEffect, useRef, useState } from "react";
import Cropper from "react-easy-crop";
import useServices from "../../utils/useServices";
import AuthContext from "../../context/AuthContext";
import ProvinceContext from "../../context/ProvinceContext";
import { useSnackbarContext } from "../../context/SnackbarContext";
import UploadProgressBar from "../../components/UploadProgressBar";
import { persian2english } from "../../components/ConvertDigits";
import { handleValidationErrors } from "../../errors/HandleValidationErrors";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CircularProgress,
  FormControl,
  FormHelperText,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { SaveOutlined, Close } from "@mui/icons-material";

const ProfilePost = () => {
  const { user, setUser } = useContext(AuthContext);
  const { getAllProvinces, allProvinces } = useContext(ProvinceContext);
  const { getMethod, postMethod, uploadPostMethod } = useServices();
  const { handleOpenSnackbar } = useSnackbarContext();
  const [loadingUpdateButton, setLoadingUpdateButton] = useState(true);
  const [loadingProfileButton, setLoadingProfileButton] = useState(true);
  const [preview, setPreview] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const fileInputRef = useRef(null);
  const [firstName, setFirstName] = useState("");
  const [firstNameError, setFirstNameError] = useState("");
  const [lastName, setLastName] = useState("");
  const [lastNameError, setLastNameError] = useState("");
  const [province, setProvince] = useState("");
  const [provinceError, setProvinceError] = useState();
  const [citiesLoading, setCitiesLoading] = useState(true);
  const [cities, setCities] = useState([]);
  const [city, setCity] = useState("");
  const [cityError, setCityError] = useState("");
  const [address, setAddress] = useState("");
  const [addressError, setAddressError] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [zipCodeError, setZipCodeError] = useState("");
  const [biography, setBiography] = useState("");
  const [biographyError, setBiographyError] = useState("");

  const isIran = Number(user?.country_id) === 100;

  useEffect(() => {
    if (isIran) {
      getAllProvinces();
    }
    // eslint-disable-next-line
  }, [isIran]);

  useEffect(() => {
    getCitiesByProvinceId();
    // eslint-disable-next-line
  }, [province]);

  useEffect(() => {
    if (user) {
      fillProfileItems();
    }
    // eslint-disable-next-line
  }, [user]);

  async function getCitiesByProvinceId() {
    setCitiesLoading(true);
    try {
      if (!province) return;

      const { data } = await getMethod(`/provinces/${province}/cities`);

      setCities(data.cities);

      if (data.capital) {
        setCity(data.capital.id);
      }
    } catch (ex) {
      console.error("Error in getCitiesProvinceId:", ex);
    } finally {
      setCitiesLoading(false);
    }
  }

  function fillProfileItems() {
    setFirstName(user?.first_name);
    setFirstNameError("");
    setLastName(user?.last_name);
    setLastNameError("");
    setProvince(user?.province_id);
    setProvinceError("");
    setCity(user?.city_id);
    setCityError("");
    setAddress(user?.address);
    setAddressError("");
    setZipCode(user?.zip_code);
    setZipCodeError("");
    setBiography(user?.biography);
    setBiographyError("");
  }

  // --- Cropper ---
  const onCropComplete = (croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setPreview(null);
    setCrop({ x: 0, y: 0 });
    setZoom(1);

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
      setUser(response);

      if (response) {
        handleOpenSnackbar({
          message: "تصویر پروفایل تغییر کرد",
        });
      }
    } catch (ex) {
      console.error(ex);
      handleOpenSnackbar({
        severity: "error",
        message: ex?.response?.data?.message,
      });
    } finally {
      setLoadingProfileButton(true);
    }
  };

  const handleUpdate = async () => {
    setLoadingUpdateButton(false);

    try {
      const obj = {
        first_name: firstName,
        last_name: lastName,
        province_id: province,
        city_id: city,
        address: address,
        zip_code: zipCode,
        biography: biography?.length > 0 ? biography : null,
      };

      const { data: response } = await postMethod("/users/update", obj);
      setUser(response);

      if (response) {
        handleOpenSnackbar({
          message: "مشخصات کاربر با موفقیت ثبت شد",
        });
      }
    } catch (ex) {
      if (ex.response && ex.response.status === 404) {
        handleOpenSnackbar({
          severity: "error",
          message: "کاربر قبلاً حذف شده است",
        });
      }
      if (ex.response && ex.response?.status === 422) {
        const errors = ex.response.data.errors;
        const errorMapping = {
          first_name: setFirstNameError,
          last_name: setLastNameError,
          address: setAddressError,
          zip_code: setZipCodeError,
          biography: setBiographyError,
        };
        handleValidationErrors(errors, errorMapping);
      }
    }

    setLoadingUpdateButton(true);
  };

  const handleFirstNameChange = (e) => {
    const currentValue = e.target.value;

    // جلوگیری از ورود حروف انگلیسی
    const persianLettersOnly = /^[\u0600-\u06FF\s]*$/;
    if (!persianLettersOnly.test(currentValue)) {
      return;
    }

    setFirstName(currentValue);
    if (currentValue?.length === 0) {
      setFirstNameError("تکمیل گزینه نام الزامی است");
    } else {
      setFirstNameError("");
    }
  };

  const handleLastNameChange = (e) => {
    const currentValue = e.target.value;

    // جلوگیری از ورود حروف انگلیسی
    const persianLettersOnly = /^[\u0600-\u06FF\s]*$/;
    if (!persianLettersOnly.test(currentValue)) {
      return;
    }

    setLastName(currentValue);
    if (currentValue?.length === 0) {
      setLastNameError("تکمیل گزینه نام خانوادگی الزامی است");
    } else {
      setLastNameError("");
    }
  };

  const handleProvinceChange = (e) => {
    const currentValue = e.target.value;
    setProvince(currentValue);
    if (currentValue?.length === 0) {
      setProvinceError("تکمیل گزینه استان الزامی است");
    } else {
      setProvinceError("");
    }
  };

  const handleCityChange = (e) => {
    const currentValue = e.target.value;
    setCity(currentValue);
    if (currentValue?.length === 0) {
      setCityError("تکمیل گزینه شهر الزامی است");
    } else {
      setCityError("");
    }
  };

  const handleAddressChange = (e) => {
    const currentValue = e.target.value;
    setAddress(currentValue);
    if (currentValue?.length === 0) {
      setAddressError("تکمیل گزینه آدرس الزامی است");
    } else {
      setAddressError("");
    }
  };

  const handleZipCodeChange = (e) => {
    const currentValue = e.target.value;
    setZipCode(persian2english(currentValue));
    if (currentValue?.length === 0) {
      setZipCodeError("تکمیل گزینه کد پستی الزامی است");
    } else {
      setZipCodeError("");
    }
  };

  const handleBiographyChange = (e) => {
    const currentValue = e.target.value;
    setFaBiography(currentValue);
  };

  return (
    <>
      <Grid container rowSpacing={3} columnSpacing={2}>
        <Grid size={{ xs: 12, sm: 12, md: 12, lg: 4, xl: 4 }}>
          <Grid
            container
            rowSpacing={1}
            columnSpacing={1}
            sx={{ marginBottom: "20px" }}
          >
            <Grid
              size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}
              container
              sx={{ justifyContent: "center" }}
            >
              <Box
                sx={{
                  width: 300,
                  height: 300,
                  borderRadius: 2,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {preview ? (
                  <>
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
                      cropSize={{ width: 300, height: 300 }}
                      objectFit="horizontal-cover"
                    />

                    <IconButton
                      onClick={handleRemoveImage}
                      size="small"
                      sx={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        bgcolor: "rgba(0,0,0,0.5)",
                        color: "#fff",
                        "&:hover": { bgcolor: "rgba(0,0,0,1)" },
                      }}
                    >
                      <Close fontSize="small" />
                    </IconButton>
                  </>
                ) : (
                  <Button
                    variant="outlined"
                    fullWidth
                    sx={{ height: "100%", borderRadius: 2 }}
                    onClick={() => fileInputRef.current.click()}
                  >
                    <Typography>{profile_avatar}</Typography>
                  </Button>
                )}
              </Box>
            </Grid>
            <Grid
              size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}
              container
              sx={{ justifyContent: "center" }}
            >
              {/* فایل اینپوت */}
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={handleImageSelect}
              />
              <Button
                variant="contained"
                size="large"
                loadingPosition="start"
                loading={!loadingProfileButton}
                disabled={!preview}
                onClick={handleProfile}
              >
                ویرایش تصویر آواتار
              </Button>
              <Box sx={{ mt: 2 }}>
                <UploadProgressBar />
              </Box>
            </Grid>
          </Grid>
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8, xl: 8 }}>
          <Card>
            <CardContent>
              <Grid container rowSpacing={3} columnSpacing={2}>
                <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6, xl: 6 }}>
                  <TextField
                    value={firstName ?? ""}
                    type="text"
                    onChange={handleFirstNameChange}
                    required
                    autoComplete="off"
                    fullWidth
                    label="نام"
                    placeholder="نام را وارد کنید"
                    variant="outlined"
                    inputProps={{
                      min: 0,
                      style: { textAlign: "center" },
                    }}
                    error={Boolean(firstNameError)}
                    helperText={firstNameError}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6, xl: 6 }}>
                  <TextField
                    value={lastName ?? ""}
                    type="text"
                    onChange={handleLastNameChange}
                    required
                    autoComplete="off"
                    fullWidth
                    label="نام خانوادگی"
                    placeholder="نام خانوادگی را وارد کنید"
                    variant="outlined"
                    inputProps={{
                      min: 0,
                      style: { textAlign: "center" },
                    }}
                    error={Boolean(lastNameError)}
                    helperText={lastNameError}
                  />
                </Grid>

                {isIran && (
                  <>
                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6, xl: 6 }}>
                      <FormControl
                        required
                        fullWidth
                        error={Boolean(provinceError)}
                      >
                        <InputLabel id="province-label">استان</InputLabel>
                        {allProvinces?.loading ? (
                          <Select value="">
                            <MenuItem>
                              <CircularProgress />
                            </MenuItem>
                          </Select>
                        ) : (
                          <Select
                            labelId="province-label"
                            value={
                              allProvinces?.status === 200 && province
                                ? province
                                : ""
                            }
                            label={typography_province}
                            onChange={handleProvinceChange}
                          >
                            {allProvinces?.allProvinces?.map((item) => (
                              <MenuItem key={item?.id} value={item?.id}>
                                {item?.name}
                              </MenuItem>
                            ))}
                          </Select>
                        )}
                        <FormHelperText>{provinceError}</FormHelperText>
                      </FormControl>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6, xl: 6 }}>
                      <FormControl
                        required
                        fullWidth
                        error={Boolean(cityError)}
                        disabled={!province}
                      >
                        <InputLabel id="city-label">شهر</InputLabel>
                        {citiesLoading ? (
                          <Select value="">
                            <MenuItem>
                              <CircularProgress />
                            </MenuItem>
                          </Select>
                        ) : (
                          <Select
                            labelId="city-label"
                            value={cities && city ? city : ""}
                            label="شهر"
                            onChange={handleCityChange}
                          >
                            {cities?.map((item, index) => (
                              <MenuItem key={index} value={item?.id}>
                                {item?.name}
                              </MenuItem>
                            ))}
                          </Select>
                        )}
                        <FormHelperText sx={{ textAlign: "justify" }}>
                          {cityError
                            ? cityError
                            : "چنانچه شهر مورد نظر در لیست نباشد آن را در بخش آدرس بنویسید"}
                        </FormHelperText>
                      </FormControl>
                    </Grid>
                  </>
                )}
                <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6, xl: 6 }}>
                  <TextField
                    value={address ?? ""}
                    type="text"
                    onChange={handleAddressChange}
                    required
                    autoComplete="off"
                    fullWidth
                    label="آدرس"
                    placeholder="آدرس را وارد کنید"
                    variant="outlined"
                    inputProps={{
                      min: 0,
                      style: { textAlign: "center" },
                    }}
                    error={Boolean(addressError)}
                    helperText={addressError}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6, xl: 6 }}>
                  <TextField
                    value={zipCode ?? ""}
                    type="text"
                    onChange={handleZipCodeChange}
                    required
                    autoComplete="off"
                    fullWidth
                    label="کد پستی"
                    placeholder="کد پستی را وارد کنید"
                    variant="outlined"
                    inputProps={{
                      min: 0,
                      style: { textAlign: "center" },
                      maxLength: 10,
                    }}
                    error={Boolean(zipCodeError)}
                    helperText={zipCodeError}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                  <TextField
                    fullWidth
                    variant="outlined"
                    type="text"
                    value={biography ?? ""}
                    onChange={handleBiographyChange}
                    autoComplete="off"
                    label="زندگی‌نامه"
                    multiline
                    rows={9}
                    inputProps={{
                      style: { textAlign: "justify" },
                      maxLength: 1000,
                    }}
                    error={Boolean(biographyError)}
                    helperText={
                      biographyError
                        ? biographyError
                        : `${biography?.length ?? 0}/1000`
                    }
                  />
                </Grid>
              </Grid>
            </CardContent>
            <CardActions
              sx={{
                justifyContent: "flex-end",
              }}
            >
              <Button
                variant="outlined"
                size="large"
                loadingPosition="start"
                loading={!loadingUpdateButton}
                disabled={
                  !firstName ||
                  !lastName ||
                  (user?.country_id === 100 && (!province || !city)) ||
                  !address ||
                  !zipCode
                }
                startIcon={<SaveOutlined />}
                onClick={handleUpdate}
              >
                ثبت
              </Button>
            </CardActions>
          </Card>
        </Grid>
      </Grid>
    </>
  );
};

export default ProfilePost;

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

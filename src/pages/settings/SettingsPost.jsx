import { useState, useEffect, useContext, useRef } from "react";
import { Fade } from "react-awesome-reveal";
import useServices from "../../utils/useServices";
import SettingsContext from "../../context/SettingsContext";
import { useSnackbarContext } from "../../context/SnackbarContext";
import UploadProgressBar from "../../components/UploadProgressBar";
import { handleValidationErrors } from "../../errors/HandleValidationErrors";
import {
  Box,
  Button,
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Grid,
  InputAdornment,
  TextField,
} from "@mui/material";
import { CloudUpload, SaveOutlined } from "@mui/icons-material";
import useSettings from "../../hooks/useSettings";

const SettingsPost = () => {
  const { handleOpenSnackbar } = useSnackbarContext();
  const { settings, getSettings } = useContext(SettingsContext);
  const { uploadPostMethod } = useServices();
  const isMounted = useRef(false);
  const [loadingUpdateButton, setLoadingUpdateButton] = useState(true);

  const {
    // values
    logo,
    favicon,
    videoCover,
    videoUrl,
    mainBackground,
    slogan,
    address,
    instagram,
    linkedin,
    phone1,
    phone2,
    tel,
    email1,
    email2,
    googleMapEmbedCode,
    contactRows,
    userRows,

    // error messages
    logoError,
    faviconError,
    videoCoverError,
    videoUrlError,
    mainBackgroundError,
    sloganError,
    addressError,
    instagramError,
    linkedinError,
    phone1Error,
    phone2Error,
    telError,
    email1Error,
    email2Error,
    googleMapEmbedCodeError,
    contactRowsError,
    userRowsError,

    // setters if needed elsewhere
    setLogo,
    setLogoError,
    setFavicon,
    setFaviconError,
    setVideoCover,
    setVideoCoverError,
    setVideoUrl,
    setVideoUrlError,
    setMainBackground,
    setMainBackgroundError,
    setSlogan,
    setSloganError,
    setAddress,
    setAddressError,
    setInstagram,
    setInstagramError,
    setLinkedin,
    setLinkedinError,
    setPhone1,
    setPhone1Error,
    setPhone2,
    setPhone2Error,
    setTel,
    setTelError,
    setEmail1,
    setEmail1Error,
    setEmail2,
    setEmail2Error,
    setGoogleMapEmbedCode,
    setGoogleMapEmbedCodeError,
    setContactRows,
    setContactRowsError,
    setUserRows,
    setUserRowsError,

    // handlers
    handleLogoChange,
    handleFaviconChange,
    handleVideoCoverChange,
    handleVideoUrlChange,
    handleMainBackgroundChange,
    handleSloganChange,
    handleAddressChange,
    handleInstagramChange,
    handleLinkedinChange,
    handlePhone1Change,
    handlePhone2Change,
    handleTelChange,
    handleEmail1Change,
    handleEmail2Change,
    handleGoogleMapEmbedCodeChange,
    handleContactRowsChange,
    handleUserRowsChange,
  } = useSettings();

  useEffect(() => {
    if (!isMounted.current) {
      getSettings();
      isMounted.current = true;
    }
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    fillItems();
    // eslint-disable-next-line
  }, [settings?.settings]);

  function fillItems() {
    setSlogan(settings?.settings?.slogan || "");
    setSloganError("");
    setAddress(settings?.settings?.address || "");
    setAddressError("");
    setInstagram(settings?.settings?.instagram || "");
    setInstagramError("");
    setLinkedin(settings?.settings?.linkedin || "");
    setLinkedinError("");
    setPhone1(settings?.settings?.phone1 || "");
    setPhone1Error("");
    setPhone2(settings?.settings?.phone2 || "");
    setPhone2Error("");
    setTel(settings?.settings?.tel || "");
    setTelError("");
    setEmail1(settings?.settings?.email1 || "");
    setEmail1Error("");
    setEmail2(settings?.settings?.email2 || "");
    setEmail2Error("");
    setGoogleMapEmbedCode(settings?.settings?.google_map_embed_code || "");
    setGoogleMapEmbedCodeError("");
    setContactRows(settings?.settings?.contact_rows || 10);
    setContactRowsError("");
    setUserRows(settings?.settings?.user_rows || 12);
    setUserRowsError("");
    setSkillRows(settings?.settings?.skill_rows || 16);
    setSkillRowsError("");
    setLogoError("");
    setFaviconError("");
    setVideoCoverError("");
    setVideoUrlError("");
    setMainBackgroundError("");
  }

  const handleUpdate = async () => {
    setLoadingUpdateButton(false);

    try {
      const formData = new FormData();

      // فایل‌ها (File)
      if (logo) formData.append("logo", logo);
      if (favicon) formData.append("favicon", favicon);
      if (videoCover) formData.append("video_cover", videoCover);
      if (videoUrl) formData.append("video_url", videoUrl);
      if (mainBackground) formData.append("main_background", mainBackground);

      // بقیه دیتا
      formData.append("slogan", slogan);
      formData.append("address", address);
      formData.append("instagram", instagram);
      formData.append("linkedin", linkedin);
      formData.append("phone1", phone1);
      formData.append("phone2", phone2);
      formData.append("tel", tel);
      formData.append("email1", email1);
      formData.append("email2", email2);
      formData.append("google_map_embed_code", googleMapEmbedCode);
      formData.append("contact_rows", contactRows);
      formData.append("user_rows", userRows);

      const response = await uploadPostMethod("/settings", formData);
      getSettings();

      if (response) {
        handleOpenSnackbar({
          message: "تنظیمات با موفقیت ویرایش شد",
        });
      }
    } catch (ex) {
      if (ex.response && ex.response.status === 404) {
        handleOpenSnackbar({
          severity: "error",
          message: "رکورد مورد نظر قبلاً حذف شده است",
        });
      }
      if (ex.response && ex.response?.status === 422) {
        const errors = ex.response.data.errors;
        const errorMapping = {
          logo: setLogoError,
          favicon: setFaviconError,
          video_cover: setVideoCoverError,
          video_url: setVideoUrlError,
          main_background: setMainBackgroundError,
          slogan: setSloganError,
          address: setAddressError,
          instagram: setInstagramError,
          linkedin: setLinkedinError,
          phone1: setPhone1Error,
          phone2: setPhone2Error,
          tel: setTelError,
          email1: setEmail1Error,
          email2: setEmail2Error,
          google_map_embed_code: setGoogleMapEmbedCodeError,
          contact_rows: setContactRowsError,
          user_rows: setUserRowsError,
        };
        handleValidationErrors(errors, errorMapping);
      }
    } finally {
      setLoadingUpdateButton(true);
    }
  };

  return (
    <Fade triggerOnce={true}>
      <Card>
        <CardHeader title={header_settings} />
        <CardContent>
          <Grid container rowSpacing={2} columnSpacing={2}>
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3, xl: 3 }}>
              <TextField
                fullWidth
                type="file"
                label="لوگو"
                onChange={handleLogoChange}
                accept="image/*"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <CloudUpload />
                      </InputAdornment>
                    ),
                  },
                }}
                error={Boolean(logoError)}
                helperText={logoError ? logoError : "1280px × 550px"}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3, xl: 3 }}>
              <TextField
                fullWidth
                type="file"
                label="آیکن محبوب"
                onChange={handleFaviconChange}
                accept="image/*"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <CloudUpload />
                      </InputAdornment>
                    ),
                  },
                }}
                error={Boolean(faviconError)}
                helperText={faviconError ? faviconError : "51px × 51px"}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3, xl: 3 }}>
              <TextField
                fullWidth
                type="file"
                label="تصویر ویدیو"
                onChange={handleVideoCoverChange}
                accept="image/*"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <CloudUpload />
                      </InputAdornment>
                    ),
                  },
                }}
                error={Boolean(videoCoverError)}
                helperText={videoCoverError ? videoCoverError : "810px × 450px"}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3, xl: 3 }}>
              <TextField
                fullWidth
                type="file"
                label="آدرس ویدیو"
                onChange={handleVideoUrlChange}
                accept="video/mp4,video/x-m4v,video/*"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <CloudUpload />
                      </InputAdornment>
                    ),
                  },
                }}
                error={Boolean(videoUrlError)}
                helperText={videoUrlError}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3, xl: 3 }}>
              <TextField
                fullWidth
                type="file"
                label="تصویر پشت زمینه"
                onChange={handleMainBackgroundChange}
                accept="image/*"
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <CloudUpload />
                      </InputAdornment>
                    ),
                  },
                }}
                error={Boolean(mainBackgroundError)}
                helperText={
                  mainBackgroundError ? mainBackgroundError : "2234px × 1259px"
                }
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3, xl: 3 }}>
              <TextField
                fullWidth
                variant="outlined"
                type="text"
                value={slogan ?? ""}
                onChange={handleSloganChange}
                autoComplete="off"
                label="شعار"
                slotProps={{
                  htmlInput: {
                    maxLength: 150,
                  },
                }}
                error={Boolean(sloganError)}
                helperText={
                  sloganError ? sloganError : `${slogan?.length ?? 0}/150`
                }
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3, xl: 3 }}>
              <TextField
                fullWidth
                variant="outlined"
                type="text"
                value={instagram ?? ""}
                onChange={handleInstagramChange}
                autoComplete="off"
                label="اینستاگرام"
                slotProps={{
                  htmlInput: {
                    maxLength: 50,
                    style: { direction: "ltr", textAlign: "left" },
                  },
                }}
                error={Boolean(instagramError)}
                helperText={instagramError}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3, xl: 3 }}>
              <TextField
                fullWidth
                variant="outlined"
                type="text"
                value={linkedin ?? ""}
                onChange={handleLinkedinChange}
                autoComplete="off"
                label="لینکدین"
                slotProps={{
                  htmlInput: {
                    maxLength: 50,
                    style: { direction: "ltr", textAlign: "left" },
                  },
                }}
                error={Boolean(linkedinError)}
                helperText={linkedinError}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3, xl: 3 }}>
              <TextField
                fullWidth
                variant="outlined"
                type="text"
                value={address ?? ""}
                onChange={handleAddressChange}
                autoComplete="off"
                label="آدرس"
                slotProps={{
                  htmlInput: {
                    maxLength: 400,
                  },
                }}
                error={Boolean(addressError)}
                helperText={
                  addressError ? addressError : `${address?.length ?? 0}/400`
                }
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3, xl: 3 }}>
              <TextField
                fullWidth
                variant="outlined"
                type="text"
                value={googleMapEmbedCode ?? ""}
                onChange={handleGoogleMapEmbedCodeChange}
                autoComplete="off"
                label="گوگل مپ"
                slotProps={{
                  htmlInput: {
                    maxLength: 1000,
                    style: { direction: "ltr", textAlign: "left" },
                  },
                }}
                error={Boolean(googleMapEmbedCodeError)}
                helperText={googleMapEmbedCodeError}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3, xl: 3 }}>
              <TextField
                fullWidth
                variant="outlined"
                type="text"
                value={phone1 ?? ""}
                onChange={handlePhone1Change}
                autoComplete="off"
                label="همراه (فوتر)"
                slotProps={{
                  htmlInput: {
                    maxLength: 20,
                    style: { direction: "ltr", textAlign: "left" },
                  },
                }}
                error={Boolean(phone1Error)}
                helperText={phone1Error}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3, xl: 3 }}>
              <TextField
                fullWidth
                variant="outlined"
                type="text"
                value={phone2 ?? ""}
                onChange={handlePhone2Change}
                autoComplete="off"
                label="همراه (تماس با ما)"
                slotProps={{
                  htmlInput: {
                    maxLength: 20,
                    style: { direction: "ltr", textAlign: "left" },
                  },
                }}
                error={Boolean(phone2Error)}
                helperText={phone2Error}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3, xl: 3 }}>
              <TextField
                fullWidth
                variant="outlined"
                type="text"
                value={tel ?? ""}
                onChange={handleTelChange}
                autoComplete="off"
                label="تلفن"
                slotProps={{
                  htmlInput: {
                    maxLength: 20,
                    style: { direction: "ltr", textAlign: "left" },
                  },
                }}
                error={Boolean(telError)}
                helperText={telError}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3, xl: 3 }}>
              <TextField
                fullWidth
                variant="outlined"
                type="text"
                value={email1 ?? ""}
                onChange={handleEmail1Change}
                autoComplete="off"
                label="ایمیل 1"
                slotProps={{
                  htmlInput: {
                    maxLength: 50,
                    style: { direction: "ltr", textAlign: "left" },
                  },
                }}
                error={Boolean(email1Error)}
                helperText={email1Error}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3, xl: 3 }}>
              <TextField
                fullWidth
                variant="outlined"
                type="text"
                value={email2 ?? ""}
                onChange={handleEmail2Change}
                autoComplete="off"
                label="ایمیل 2"
                slotProps={{
                  htmlInput: {
                    maxLength: 50,
                    style: { direction: "ltr", textAlign: "left" },
                  },
                }}
                error={Boolean(email2Error)}
                helperText={email2Error}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3, xl: 3 }}>
              <TextField
                fullWidth
                variant="outlined"
                type="text"
                value={contactRows ?? ""}
                onChange={handleContactRowsChange}
                autoComplete="off"
                label="نمایش تعداد سطرهای تماس با ما"
                slotProps={{
                  htmlInput: {
                    maxLength: 5,
                    style: { direction: "ltr", textAlign: "left" },
                  },
                }}
                error={Boolean(contactRowsError)}
                helperText={contactRowsError}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 3, xl: 3 }}>
              <TextField
                fullWidth
                variant="outlined"
                type="text"
                value={userRows ?? ""}
                onChange={handleUserRowsChange}
                autoComplete="off"
                label="نمایش تعداد سطر کاربران"
                slotProps={{
                  htmlInput: {
                    maxLength: 5,
                    style: { direction: "ltr", textAlign: "left" },
                  },
                }}
                error={Boolean(userRowsError)}
                helperText={userRowsError}
              />
            </Grid>
          </Grid>
          <Box sx={{ mt: 2 }}>
            <UploadProgressBar />
          </Box>
        </CardContent>
        <CardActions sx={{ justifyContent: "flex-end" }}>
          <Button
            variant="outlined"
            size="large"
            loadingPosition="start"
            loading={!loadingUpdateButton}
            disabled={!contactRows || !userRows}
            startIcon={<SaveOutlined />}
            onClick={handleUpdate}
          >
            ذخیره
          </Button>
        </CardActions>
      </Card>
    </Fade>
  );
};

export default SettingsPost;

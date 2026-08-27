import { useContext, useEffect, useRef, useState } from "react";
import { Fade } from "react-awesome-reveal";
import useServices from "../../utils/useServices";
import { tokens } from "../../theme";
import { useSnackbarContext } from "../../context/SnackbarContext";
import SettingsContext from "../../context/SettingsContext";
import { handleValidationErrors } from "../../errors/HandleValidationErrors";
import {
  useTheme,
  Box,
  Button,
  Grid,
  Link,
  TextField,
  Typography,
} from "@mui/material";
import { Phone, LocationOn, Email } from "@mui/icons-material";
import { styled } from "@mui/system";

const SingleContactInfo = styled(Box, {
  shouldForwardProp: (prop) => prop !== "isLast",
})(({ theme, isLast }) => ({
  textAlign: "center",
  padding: "0 30px",
  position: "relative",
  transition: "all ease 0.5s",
  "&:hover": {
    transform: "translateY(-5px)",
  },
  [theme.breakpoints.up("md")]: {
    ...(isLast
      ? {}
      : { borderRight: `1px solid ${tokens(theme.palette.mode).grey[800]}` }),
  },
}));

const StyledIcon = styled("div")(({ theme }) => ({
  fontSize: "54px",
  marginBottom: theme.spacing(3),
  [theme.breakpoints.down("md")]: {
    fontSize: "42px",
    marginBottom: theme.spacing(2),
  },
}));

const StyledText = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  marginBottom: theme.spacing(4),
}));

const StyledLink = styled(Link)(({ theme }) => ({
  display: "block",
  color: tokens(theme.palette.mode).grey[500],
}));

const StyledTypography = styled(Typography)(({ theme }) => ({
  color: tokens(theme.palette.mode).grey[500],
}));

const ContactFormBox = styled(Box)({
  textAlign: "center",
  padding: "0 30px",
});

const Contact = () => {
  const { handleOpenSnackbar } = useSnackbarContext();
  const { getSettings, settings } = useContext(SettingsContext);
  const { postMethod } = useServices();
  const theme = useTheme();
  const mode = theme.palette.mode;
  const colors = tokens(mode);
  const isMounted = useRef(false);
  const [loadingSubmitButton, setLoadingSubmitButton] = useState(true);
  const [fullName, setFullName] = useState("");
  const [fullNameError, setFullNameError] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [subject, setSubject] = useState("");
  const [subjectError, setSubjectError] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactMessageError, setContactMessageError] = useState("");

  useEffect(() => {
    if (!isMounted.current) {
      getSettings();
      isMounted.current = true;
    }
    // eslint-disable-next-line
  }, []);

  const handleSubmit = async () => {
    setLoadingSubmitButton(false);

    try {
      const obj = {
        full_name: fullName,
        email: email,
        subject: subject,
        message: contactMessage,
      };

      const response = await postMethod("/contacts", obj);

      if (response) {
        handleOpenSnackbar({
          message: "پیام شما با موفقیت ارسال شد",
        });
      }
    } catch (ex) {
      if (ex.response && ex.response?.status === 422) {
        const errors = ex.response.data.errors;
        const errorMapping = {
          full_name: setFullNameError,
          email: setEmailError,
          subject: setSubjectError,
          message: setContactMessageError,
        };
        handleValidationErrors(errors, errorMapping);
      }
    } finally {
      setLoadingSubmitButton(true);
    }
  };

  const handleFullNameChange = (e) => {
    const currentValue = e.target.value;
    setFullName(currentValue);
    if (currentValue?.length === 0) {
      setFullNameError("تکمیل گزینه نام و نام خانوادگی الزامی است");
    } else {
      setFullNameError("");
    }
  };

  const handleEmailChange = (e) => {
    const currentValue = e.target.value;
    setEmail(currentValue);
    if (currentValue?.length === 0) {
      return setEmailError("تکمیل گزینه ایمیل الزامی است");
    } else {
      setEmailError("");
    }
    if (!validateEmail(currentValue)) {
      setEmailError("گزینه ایمیل باید یک آدرس ایمیل صحیح باشد");
    } else {
      setEmailError("");
    }
  };

  const validateEmail = (email) => {
    const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
    return emailRegex.test(email);
  };

  const handleSubjectChange = (e) => {
    const currentValue = e.target.value;
    setSubject(currentValue);
    if (currentValue?.length === 0) {
      setSubjectError("تکمیل گزینه موضوع الزامی است");
    } else {
      setSubjectError("");
    }
  };

  const handleContactMessageChange = (e) => {
    const currentValue = e.target.value;
    setContactMessage(currentValue);
    if (currentValue?.length === 0) {
      setContactMessageError("تکمیل گزینه پیام الزامی است");
    } else {
      setContactMessageError("");
    }
  };

  return (
    <Grid container rowSpacing={10}>
      <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4, xl: 4 }}>
        <SingleContactInfo isLast={true} color="text.primary">
          <StyledIcon as={Phone} />
          <StyledText variant="h3">با ما تماس بگیرید</StyledText>
          <StyledLink
            href={`tel:${settings?.settings?.phone2 || ""}`}
            underline="none"
          >
            موبایل :{" "}
            <Typography
              variant="span"
              style={{ direction: "ltr", unicodeBidi: "embed" }}
            >
              {settings?.settings?.phone2 || ""}
            </Typography>
          </StyledLink>
          <StyledLink
            href={`tel:${settings?.settings?.tel || ""}`}
            underline="none"
          >
            تلفن :{" "}
            <Typography
              variant="span"
              style={{ direction: "ltr", unicodeBidi: "embed" }}
            >
              {settings?.settings?.tel || ""}
            </Typography>
          </StyledLink>
        </SingleContactInfo>
      </Grid>
      <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4, xl: 4 }}>
        <SingleContactInfo isLast={false} color="text.primary">
          <StyledIcon as={LocationOn} />
          <StyledText variant="h3">آدرس</StyledText>
          <StyledTypography>
            {settings?.settings?.address || ""}
          </StyledTypography>
        </SingleContactInfo>
      </Grid>
      <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4, xl: 4 }}>
        <SingleContactInfo isLast={false} color="text.primary">
          <StyledIcon as={Email} />
          <StyledText variant="h3">ایمیل</StyledText>
          <StyledTypography>
            {settings?.settings?.email1 || ""}
          </StyledTypography>
          <StyledTypography>
            {settings?.settings?.email2 || ""}
          </StyledTypography>
        </SingleContactInfo>
      </Grid>
      <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
        <ContactFormBox color="text.secondary">
          <StyledText variant="h6">
            برای کسب اطلاعات بیشتر با ما در تماس باشید
          </StyledText>
          <Grid
            container
            rowSpacing={2}
            columnSpacing={3}
            sx={{
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Grid size={{ xs: 12, sm: 12, md: 12, lg: 4, xl: 4 }}>
              <TextField
                value={fullName ?? ""}
                type="text"
                onChange={handleFullNameChange}
                required
                autoComplete="off"
                fullWidth
                label="نام و نام خانوادگی"
                placeholder="نام و نام خانوادگی را وارد کنید"
                variant="outlined"
                inputProps={{
                  min: 0,
                  style: { textAlign: "center" },
                }}
                error={Boolean(fullNameError)}
                helperText={fullNameError}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 12, lg: 4, xl: 4 }}>
              <TextField
                value={email ?? ""}
                type="text"
                onChange={handleEmailChange}
                required
                autoComplete="off"
                fullWidth
                label="ایمیل"
                placeholder="ایمیل را وارد کنید"
                variant="outlined"
                inputProps={{
                  min: 0,
                  style: { textAlign: "center" },
                }}
                error={Boolean(emailError)}
                helperText={emailError}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8, xl: 8 }}>
              <TextField
                value={subject ?? ""}
                type="text"
                onChange={handleSubjectChange}
                required
                autoComplete="off"
                fullWidth
                label="موضوع"
                placeholder="موضوع را وارد کنید"
                variant="outlined"
                error={Boolean(subjectError)}
                helperText={subjectError}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8, xl: 8 }}>
              <TextField
                value={contactMessage ?? ""}
                type="text"
                onChange={handleContactMessageChange}
                required
                autoComplete="off"
                fullWidth
                multiline
                rows={6}
                label="متن پیام"
                placeholder="پیام خود را وارد کنید"
                variant="outlined"
                inputProps={{
                  maxLength: 600,
                  style: { textAlign: "justify" },
                }}
                error={Boolean(contactMessageError)}
                helperText={contactMessageError}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 8, lg: 8, xl: 8 }}>
              <Button
                variant="contained"
                size="large"
                sx={{
                  borderRadius: 28,
                  padding: "15px 40px",
                }}
                loadingPosition="start"
                loading={!loadingSubmitButton}
                disabled={
                  fullName?.length === 0 ||
                  emailError?.length > 0 ||
                  !subject ||
                  !contactMessage
                }
                onClick={handleSubmit}
              >
                ارسال پیام
              </Button>
            </Grid>
            <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
              <Fade triggerOnce={true}>
                <Box>
                  <iframe
                    title="googleMapFrame"
                    src={settings?.settings?.google_map_embed_code}
                    width="100%"
                    height="400"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </Box>
              </Fade>
            </Grid>
          </Grid>
        </ContactFormBox>
      </Grid>
    </Grid>
  );
};

export default Contact;

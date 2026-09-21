import { useContext, useEffect, useRef, useState } from "react";
import useServices from "../../../utils/useServices";
import { useSnackbarContext } from "../../../context/SnackbarContext";
import SettingsContext from "../../../context/SettingsContext";
import { handleValidationErrors } from "../../../errors/HandleValidationErrors";

import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  Link,
  TextField,
  Typography,
} from "@mui/material";

import {
  EmailRounded,
  LocationOnRounded,
  PhoneRounded,
  SendRounded,
} from "@mui/icons-material";

const ContactItem = ({ icon, title, children }) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "flex-start",
      gap: 1.5,
      py: 1.75,
    }}
  >
    <Box
      sx={{
        width: 42,
        height: 42,
        minWidth: 42,
        borderRadius: 2,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "action.hover",
        color: "primary.main",
      }}
    >
      {icon}
    </Box>

    <Box
      sx={{
        minWidth: 0,
        flex: 1,
      }}
    >
      <Typography variant="body2" fontWeight={700} sx={{ mb: 0.75 }}>
        {title}
      </Typography>

      {children}
    </Box>
  </Box>
);

const PhoneRow = ({ label, value }) => {
  if (!value) return null;

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        direction: "ltr",
        width: "100%",
        minWidth: 0,
        mb: 0.75,
      }}
    >
      <Typography
        component="span"
        sx={{
          direction: "ltr",
          whiteSpace: "nowrap",
          color: "text.secondary",
          fontSize: "0.875rem",
          flexShrink: 0,
        }}
      >
        {label}:
      </Typography>

      <Link
        component="a"
        href={`tel:${value}`}
        underline="none"
        dir="rtl"
        sx={{
          direction: "rtl",
          unicodeBidi: "isolate",
          display: "inline-block",
          flexShrink: 0,
          whiteSpace: "nowrap",
          color: "text.secondary",
          fontVariantNumeric: "tabular-nums",
          "&:hover": {
            color: "primary.main",
          },
        }}
      >
        {value}
      </Link>
    </Box>
  );
};

const EmailRow = ({ value }) => {
  if (!value) return null;

  return (
    <Link
      component="a"
      href={`mailto:${value}`}
      underline="hover"
      dir="rtl"
      sx={{
        display: "block",
        direction: "rtl",
        unicodeBidi: "isolate",
        width: "100%",
        minWidth: 0,
        color: "text.secondary",
        fontSize: "0.875rem",
        lineHeight: 1.8,
        overflowWrap: "anywhere",
        wordBreak: "break-word",
        textAlign: "right",
      }}
    >
      {value}
    </Link>
  );
};

/*
 * مقدار google_map_embed_code ممکن است:
 *
 * 1. کد کامل iframe باشد:
 *    <iframe src="https://www.google.com/maps/embed?..."></iframe>
 *
 * 2. فقط URL باشد.
 *
 * این تابع هر دو حالت را مدیریت می‌کند.
 */
const getMapSrc = (value) => {
  if (!value || typeof value !== "string") {
    return "";
  }

  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return "";
  }

  // اگر کد کامل iframe باشد، src را استخراج می‌کنیم.
  const iframeSrcMatch = trimmedValue.match(
    /<iframe[^>]+src=["']([^"']+)["']/i,
  );

  if (iframeSrcMatch?.[1]) {
    return iframeSrcMatch[1];
  }

  // اگر خود مقدار یک URL باشد.
  if (
    trimmedValue.startsWith("http://") ||
    trimmedValue.startsWith("https://")
  ) {
    return trimmedValue;
  }

  return "";
};

const Contact = () => {
  const { getSettings, settings } = useContext(SettingsContext);
  const { postMethod } = useServices();
  const { handleOpenSnackbar } = useSnackbarContext();

  const initialized = useRef(false);

  const [fullName, setFullName] = useState("");
  const [fullNameError, setFullNameError] = useState("");

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const [subject, setSubject] = useState("");
  const [subjectError, setSubjectError] = useState("");

  const [contactMessage, setContactMessage] = useState("");
  const [contactMessageError, setContactMessageError] = useState("");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialized.current) {
      return;
    }

    initialized.current = true;
    getSettings();
  }, [getSettings]);

  const phone = settings?.data?.phone2 || "";
  const telephone = settings?.data?.tel || "";
  const address = settings?.data?.address || "";
  const email1 = settings?.data?.email1 || "";
  const email2 = settings?.data?.email2 || "";

  const mapSrc = getMapSrc(settings?.data?.google_map_embed_code || "");

  const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const clearErrors = () => {
    setFullNameError("");
    setEmailError("");
    setSubjectError("");
    setContactMessageError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    clearErrors();

    let hasError = false;

    if (!fullName.trim()) {
      setFullNameError("لطفاً نام و نام خانوادگی را وارد کنید");
      hasError = true;
    }

    if (!email.trim()) {
      setEmailError("لطفاً ایمیل را وارد کنید");
      hasError = true;
    } else if (!validateEmail(email.trim())) {
      setEmailError("فرمت ایمیل صحیح نیست");
      hasError = true;
    }

    if (!subject.trim()) {
      setSubjectError("لطفاً موضوع را وارد کنید");
      hasError = true;
    }

    if (!contactMessage.trim()) {
      setContactMessageError("لطفاً پیام خود را وارد کنید");
      hasError = true;
    }

    if (hasError) {
      return;
    }

    setLoading(true);

    try {
      await postMethod("/contacts", {
        full_name: fullName.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: contactMessage.trim(),
      });

      handleOpenSnackbar({
        message: "پیام شما با موفقیت ارسال شد",
      });

      setFullName("");
      setEmail("");
      setSubject("");
      setContactMessage("");

      clearErrors();
    } catch (error) {
      if (error?.response?.status === 422) {
        handleValidationErrors(error, {
          full_name: setFullNameError,
          email: setEmailError,
          subject: setSubjectError,
          message: setContactMessageError,
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ width: "100%" }}>
      {/* Header */}
      <Box sx={{ mb: { xs: 3, md: 4 } }}>
        <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
          تماس با ما
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            maxWidth: 760,
            lineHeight: 1.9,
          }}
        >
          برای ارتباط با ما، ارسال پیشنهاد یا مطرح کردن سوالات خود می‌توانید از
          اطلاعات تماس زیر استفاده کنید یا فرم را تکمیل نمایید.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* اطلاعات تماس */}
        <Grid size={{ xs: 12, md: 5 }}>
          <Card
            sx={{
              height: "100%",
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
              boxShadow: "none",
              overflow: "hidden",
            }}
          >
            <CardContent
              sx={{
                p: { xs: 2.5, sm: 3, md: 4 },
              }}
            >
              <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
                اطلاعات تماس
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  lineHeight: 1.8,
                  mb: 2,
                }}
              >
                راه‌های ارتباطی با مجموعه را از این بخش مشاهده کنید.
              </Typography>

              <Divider />

              {/* شماره تماس */}
              {(phone || telephone) && (
                <ContactItem
                  icon={<PhoneRounded fontSize="small" />}
                  title="شماره تماس"
                >
                  <Box
                    sx={{
                      width: "100%",
                      overflow: "hidden",
                    }}
                  >
                    <PhoneRow label="موبایل" value={phone} />

                    <PhoneRow label="تلفن" value={telephone} />
                  </Box>
                </ContactItem>
              )}

              {/* ایمیل */}
              {(email1 || email2) && (
                <>
                  <Divider />

                  <ContactItem
                    icon={<EmailRounded fontSize="small" />}
                    title="ایمیل"
                  >
                    <Box
                      sx={{
                        width: "100%",
                        minWidth: 0,
                        maxWidth: "100%",
                      }}
                    >
                      {email1 && (
                        <Box
                          sx={{
                            width: "100%",
                            minWidth: 0,
                            mb: email2 ? 1 : 0,
                          }}
                        >
                          <EmailRow value={email1} />
                        </Box>
                      )}

                      {email2 && (
                        <Box
                          sx={{
                            width: "100%",
                            minWidth: 0,
                          }}
                        >
                          <EmailRow value={email2} />
                        </Box>
                      )}
                    </Box>
                  </ContactItem>
                </>
              )}

              {/* آدرس */}
              {address && (
                <>
                  <Divider />

                  <ContactItem
                    icon={<LocationOnRounded fontSize="small" />}
                    title="آدرس"
                  >
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        lineHeight: 1.9,
                        wordBreak: "break-word",
                      }}
                    >
                      {address}
                    </Typography>
                  </ContactItem>
                </>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* فرم */}
        <Grid size={{ xs: 12, md: 7 }}>
          <Card
            sx={{
              height: "100%",
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
              boxShadow: "none",
              overflow: "hidden",
            }}
          >
            <CardContent
              sx={{
                p: { xs: 2.5, sm: 3, md: 4 },
              }}
            >
              <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
                ارسال پیام
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  lineHeight: 1.8,
                  mb: 2,
                }}
              >
                فرم زیر را تکمیل کنید تا پیام شما برای ما ارسال شود.
              </Typography>

              <Divider sx={{ mb: 3 }} />

              <Box component="form" onSubmit={handleSubmit} noValidate>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="نام و نام خانوادگی"
                      value={fullName}
                      onChange={(event) => {
                        setFullName(event.target.value);

                        if (fullNameError) {
                          setFullNameError("");
                        }
                      }}
                      error={Boolean(fullNameError)}
                      helperText={fullNameError}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      type="email"
                      label="ایمیل"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);

                        if (emailError) {
                          setEmailError("");
                        }
                      }}
                      error={Boolean(emailError)}
                      helperText={emailError}
                      slotProps={{
                        htmlInput: {
                          dir: "ltr",
                        },
                      }}
                    />
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      label="موضوع"
                      value={subject}
                      onChange={(event) => {
                        setSubject(event.target.value);

                        if (subjectError) {
                          setSubjectError("");
                        }
                      }}
                      error={Boolean(subjectError)}
                      helperText={subjectError}
                    />
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      multiline
                      minRows={5}
                      label="پیام شما"
                      value={contactMessage}
                      onChange={(event) => {
                        setContactMessage(event.target.value);

                        if (contactMessageError) {
                          setContactMessageError("");
                        }
                      }}
                      error={Boolean(contactMessageError)}
                      helperText={contactMessageError}
                    />
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      fullWidth
                      loading={loading}
                      loadingPosition="start"
                      startIcon={!loading ? <SendRounded /> : undefined}
                      sx={{
                        borderRadius: 2.5,
                        py: 1.35,
                        fontWeight: 600,
                        boxShadow: "none",
                        "&:hover": {
                          boxShadow: "none",
                        },
                      }}
                    >
                      ارسال پیام
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* نقشه */}
        {mapSrc && (
          <Grid size={{ xs: 12 }}>
            <Card
              sx={{
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
                boxShadow: "none",
                overflow: "hidden",
              }}
            >
              <CardContent
                sx={{
                  p: { xs: 2.5, sm: 3, md: 4 },
                }}
              >
                <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
                  موقعیت ما
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    lineHeight: 1.8,
                    mb: 2,
                  }}
                >
                  موقعیت مجموعه را روی نقشه مشاهده کنید.
                </Typography>

                <Divider sx={{ mb: 3 }} />

                <Box
                  sx={{
                    width: "100%",
                    height: {
                      xs: 280,
                      sm: 360,
                      md: 420,
                    },
                    borderRadius: 2.5,
                    overflow: "hidden",
                    bgcolor: "action.hover",
                  }}
                >
                  <Box
                    component="iframe"
                    src={mapSrc}
                    title="موقعیت روی نقشه"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    sx={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      border: 0,
                    }}
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        )}
      </Grid>
    </Box>
  );
};

export default Contact;

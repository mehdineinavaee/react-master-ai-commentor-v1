import { useState } from "react";

import useServices from "../../../utils/useServices";
import { useSnackbarContext } from "../../../context/SnackbarContext";
import { handleValidationErrors } from "../../../errors/HandleValidationErrors";

import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  TextField,
  Typography,
} from "@mui/material";

import { SendRounded } from "@mui/icons-material";

const Form = () => {
  const { postMethod } = useServices();
  const { handleOpenSnackbar } = useSnackbarContext();

  const [fullName, setFullName] = useState("");
  const [fullNameError, setFullNameError] = useState("");

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const [subject, setSubject] = useState("");
  const [subjectError, setSubjectError] = useState("");

  const [contactMessage, setContactMessage] = useState("");
  const [contactMessageError, setContactMessageError] = useState("");

  const [loading, setLoading] = useState(false);

  const validateEmail = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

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

    if (hasError) return;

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
  );
};

export default Form;

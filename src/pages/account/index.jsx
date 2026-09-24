import { useState } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import {
  DeleteRounded,
  LockOutlined,
  ManageAccountsRounded,
  SaveRounded,
} from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";

const defaultForm = {
  username: "admin",
  email: "admin@example.com",
  mobile: "09120000000",
  language: "fa",
};

export default function Account() {
  const [form, setForm] = useState(defaultForm);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    setSnackbar({
      open: true,
      message: "تغییرات حساب با موفقیت ذخیره شد.",
      severity: "success",
    });
  };

  const handleDelete = () => {
    setDeleteOpen(false);

    setSnackbar({
      open: true,
      message: "درخواست حذف حساب ثبت شد.",
      severity: "success",
    });
  };

  const handleCloseSnackbar = (_, reason) => {
    if (reason === "clickaway") {
      return;
    }

    setSnackbar((prev) => ({
      ...prev,
      open: false,
    }));
  };

  return (
    <Box>
      {/* Header */}
      <PageHeader
        title="حساب کاربری"
        description="مدیریت اطلاعات و تنظیمات حساب"
        icon={ManageAccountsRounded}
      />

      <Stack spacing={3}>
        {/* Account Information */}
        <Card
          sx={{
            borderRadius: 3,
            border: "1px solid",
            borderColor: "divider",
            boxShadow: "none",
            overflow: "hidden",
          }}
        >
          <CardContent sx={{ p: { xs: 2.5, sm: 3, md: 4 } }}>
            <Stack spacing={3}>
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  اطلاعات حساب
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  اطلاعات اصلی حساب کاربری خود را مدیریت کنید.
                </Typography>
              </Box>

              <Divider />

              <TextField
                name="username"
                label="نام کاربری"
                value={form.username}
                onChange={handleChange}
                fullWidth
                slotProps={{
                  htmlInput: {
                    dir: "ltr",
                  },
                }}
              />

              <TextField
                name="email"
                label="ایمیل"
                type="email"
                value={form.email}
                onChange={handleChange}
                fullWidth
                slotProps={{
                  htmlInput: {
                    dir: "ltr",
                  },
                }}
              />

              <TextField
                name="mobile"
                label="شماره موبایل"
                value={form.mobile}
                onChange={handleChange}
                fullWidth
                slotProps={{
                  htmlInput: {
                    dir: "ltr",
                  },
                }}
              />

              <FormControl fullWidth>
                <InputLabel id="account-language-label">زبان</InputLabel>

                <Select
                  labelId="account-language-label"
                  name="language"
                  value={form.language}
                  label="زبان"
                  onChange={handleChange}
                >
                  <MenuItem value="fa">فارسی</MenuItem>
                  <MenuItem value="en">English</MenuItem>
                </Select>
              </FormControl>

              <Button
                variant="contained"
                size="large"
                startIcon={<SaveRounded />}
                onClick={handleSave}
                sx={{
                  alignSelf: "flex-start",
                  borderRadius: 2.5,
                  px: 2.5,
                  fontWeight: 600,
                  boxShadow: "none",
                  "&:hover": {
                    boxShadow: "none",
                  },
                }}
              >
                ذخیره تغییرات
              </Button>
            </Stack>
          </CardContent>
        </Card>

        {/* Security */}
        <Card
          sx={{
            borderRadius: 3,
            border: "1px solid",
            borderColor: "divider",
            boxShadow: "none",
            overflow: "hidden",
          }}
        >
          <CardContent sx={{ p: { xs: 2.5, sm: 3, md: 4 } }}>
            <Stack spacing={2.5}>
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  امنیت حساب
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  برای تغییر رمز عبور یا تنظیمات امنیتی حساب اقدام کنید.
                </Typography>
              </Box>

              <Divider />

              <Button
                variant="outlined"
                size="large"
                startIcon={<LockOutlined />}
                href="/user/reset/password"
                sx={{
                  alignSelf: "flex-start",
                  borderRadius: 2.5,
                  px: 2.5,
                  fontWeight: 600,
                }}
              >
                تغییر رمز عبور
              </Button>
            </Stack>
          </CardContent>
        </Card>

        {/* Delete Account */}
        <Card
          sx={{
            borderRadius: 3,
            border: "1px solid",
            borderColor: "divider",
            boxShadow: "none",
            overflow: "hidden",
          }}
        >
          <CardContent sx={{ p: { xs: 2.5, sm: 3, md: 4 } }}>
            <Stack spacing={2.5}>
              <Box>
                <Typography variant="h6" fontWeight={700} color="error.main">
                  حذف حساب
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  حذف حساب یک عملیات دائمی است و اطلاعات حساب قابل بازیابی
                  نخواهد بود.
                </Typography>
              </Box>

              <Divider />

              <Button
                color="error"
                variant="outlined"
                size="large"
                startIcon={<DeleteRounded />}
                onClick={() => setDeleteOpen(true)}
                sx={{
                  alignSelf: "flex-start",
                  borderRadius: 2.5,
                  px: 2.5,
                  fontWeight: 600,
                }}
              >
                حذف حساب
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Stack>

      {/* Delete Confirmation */}
      <Dialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle fontWeight={700}>حذف حساب</DialogTitle>

        <DialogContent>
          <DialogContentText sx={{ lineHeight: 1.9 }}>
            آیا از حذف حساب کاربری خود مطمئن هستید؟ این عملیات دائمی است و
            اطلاعات حساب قابل بازیابی نخواهد بود.
          </DialogContentText>
        </DialogContent>

        <DialogActions
          sx={{
            px: 3,
            pb: 2.5,
            gap: 1,
          }}
        >
          <Button
            variant="outlined"
            onClick={() => setDeleteOpen(false)}
            sx={{
              borderRadius: 2,
              fontWeight: 600,
            }}
          >
            انصراف
          </Button>

          <Button
            color="error"
            variant="contained"
            onClick={handleDelete}
            sx={{
              borderRadius: 2,
              fontWeight: 600,
              boxShadow: "none",
              "&:hover": {
                boxShadow: "none",
              },
            }}
          >
            حذف حساب
          </Button>
        </DialogActions>
      </Dialog>

      {/* Feedback */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3500}
        onClose={handleCloseSnackbar}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

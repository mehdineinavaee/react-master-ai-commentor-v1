import { useState } from "react";

import { Alert, Box, Snackbar, Stack } from "@mui/material";
import { ManageAccountsRounded } from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";
import AccountInformation from "./components/AccountInformation";
import AccountSecurity from "./components/AccountSecurity";
import DeleteAccountSection from "./components/DeleteAccountSection";
import DeleteAccountDialog from "./components/DeleteAccountDialog";

const defaultForm = {
  username: "admin",
  email: "admin@example.com",
  mobile: "09120000000",
  language: "fa",
};

const Account = () => {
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
      <PageHeader
        title="حساب کاربری"
        description="مدیریت اطلاعات و تنظیمات حساب"
        icon={ManageAccountsRounded}
      />

      <Stack spacing={3}>
        <AccountInformation
          form={form}
          onChange={handleChange}
          onSave={handleSave}
        />

        <AccountSecurity />

        <DeleteAccountSection onDelete={() => setDeleteOpen(true)} />
      </Stack>

      <DeleteAccountDialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onDelete={handleDelete}
      />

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
};

export default Account;

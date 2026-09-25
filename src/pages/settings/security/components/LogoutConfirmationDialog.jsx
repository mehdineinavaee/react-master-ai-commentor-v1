import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";

import { LogoutRounded } from "@mui/icons-material";

export default function LogoutConfirmationDialog({ open, onClose, onConfirm }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle fontWeight={700}>خروج از سایر دستگاه‌ها</DialogTitle>

      <DialogContent>
        <DialogContentText sx={{ lineHeight: 1.9 }}>
          آیا مطمئن هستید؟ تمام نشست‌های فعال به‌جز نشست فعلی از حساب خارج
          خواهند شد.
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
          onClick={onClose}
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
          startIcon={<LogoutRounded />}
          onClick={onConfirm}
          sx={{
            borderRadius: 2,
            fontWeight: 600,
            boxShadow: "none",
            "&:hover": {
              boxShadow: "none",
            },
          }}
        >
          خروج از دستگاه‌ها
        </Button>
      </DialogActions>
    </Dialog>
  );
}

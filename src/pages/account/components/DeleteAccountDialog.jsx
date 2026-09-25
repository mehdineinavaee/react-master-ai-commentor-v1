import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";

const DeleteAccountDialog = ({ open, onClose, onDelete }) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle fontWeight={700}>حذف حساب</DialogTitle>

      <DialogContent>
        <DialogContentText sx={{ lineHeight: 1.9 }}>
          آیا از حذف حساب کاربری خود مطمئن هستید؟ این عملیات دائمی است و اطلاعات
          حساب قابل بازیابی نخواهد بود.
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
          onClick={onDelete}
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
  );
};

export default DeleteAccountDialog;

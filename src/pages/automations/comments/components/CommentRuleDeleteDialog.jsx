import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";

const CommentRuleDeleteDialog = ({ open, rule, onClose, onConfirm }) => {
  if (!rule) return null;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>حذف قانون</DialogTitle>

      <DialogContent>
        <Typography color="text.secondary">
          آیا از حذف قانون «{rule.title}» اطمینان دارید؟
        </Typography>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose}>انصراف</Button>

        <Button variant="contained" color="error" onClick={onConfirm}>
          حذف قانون
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CommentRuleDeleteDialog;

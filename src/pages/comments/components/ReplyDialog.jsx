import { useEffect, useState } from "react";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import SendRounded from "@mui/icons-material/SendRounded";

const ReplyDialog = ({ open, comment, onClose, onSend }) => {
  const [body, setBody] = useState("");
  const [sending, setSending] = useState(false);
  const [bodyError, setBodyError] = useState("");

  useEffect(() => {
    if (open) {
      setBody("");
      setBodyError("");
      setSending(false);
    }
  }, [open]);

  const handleBodyChange = (e) => {
    const currentValue = e.target.value;

    if (currentValue?.length === 0) {
      setBodyError("تکمیل متن پاسخ الزامی است");
    } else {
      setBodyError("");
    }

    setBody(currentValue);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (body?.length === 0) {
      setBodyError("تکمیل متن پاسخ الزامی است");

      return;
    }

    setSending(true);

    const success = await onSend(body);

    setSending(false);

    if (success) {
      onClose();
    }
  };

  return (
    <Dialog
      fullWidth
      maxWidth="sm"
      open={open}
      onClose={onClose}
      aria-labelledby="reply-dialog-title"
    >
      <DialogTitle id="reply-dialog-title">پاسخ به کامنت</DialogTitle>

      <IconButton
        aria-label="بستن"
        onClick={onClose}
        sx={(theme) => ({
          position: "absolute",
          right: 8,
          top: 8,
          color: theme.palette.grey[500],
        })}
      >
        <CloseIcon />
      </IconButton>

      <DialogContent>
        <Stack spacing={2.5}>
          {comment && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                p: 1.5,
                borderRadius: 2,
                bgcolor: "action.hover",
              }}
            >
              {comment.body}
            </Typography>
          )}

          <TextField
            label="متن پاسخ"
            value={body}
            onChange={handleBodyChange}
            error={Boolean(bodyError)}
            helperText={bodyError}
            multiline
            rows={4}
            fullWidth
            autoFocus
          />
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} color="inherit">
          انصراف
        </Button>

        <Button
          type="submit"
          variant="contained"
          startIcon={<SendRounded />}
          disabled={sending || body?.length === 0}
          onClick={handleSubmit}
          sx={{
            borderRadius: 2.5,
            fontWeight: 600,
            boxShadow: "none",

            "&:hover": {
              boxShadow: "none",
            },
          }}
        >
          {sending ? "در حال ارسال..." : "ارسال پاسخ"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ReplyDialog;

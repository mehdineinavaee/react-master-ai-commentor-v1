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
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";

const emptyForm = {
  title: "",
  description: "",
  value: "",
  response: "",
};

const CommentRuleDialog = ({ open, onClose, onSubmit }) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(emptyForm);
      setErrors({});
      setSending(false);
    }
  }, [open]);

  const handleChange = (field) => (e) => {
    const currentValue = e.target.value;

    setForm((prev) => ({ ...prev, [field]: currentValue }));

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validate = () => {
    const next = {};

    if (!form.title?.trim()) {
      next.title = "تکمیل عنوان الزامی است";
    }

    if (!form.value?.trim()) {
      next.value = "تکمیل کلمه کلیدی الزامی است";
    }

    if (!form.response?.trim()) {
      next.response = "تکمیل متن پاسخ الزامی است";
    }

    setErrors(next);

    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    setSending(true);

    const success = await onSubmit({
      title: form.title.trim(),
      description: form.description?.trim() || null,
      value: form.value.trim(),
      response: form.response.trim(),
      is_active: true,
    });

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
      aria-labelledby="comment-rule-dialog-title"
    >
      <DialogTitle id="comment-rule-dialog-title">
        ایجاد قانون پاسخ خودکار
      </DialogTitle>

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
        <Stack spacing={2.5} sx={{ pt: 1 }}>
          <TextField
            label="عنوان قانون"
            value={form.title}
            onChange={handleChange("title")}
            error={Boolean(errors.title)}
            helperText={errors.title}
            fullWidth
            autoFocus
          />

          <TextField
            label="توضیحات (اختیاری)"
            value={form.description}
            onChange={handleChange("description")}
            fullWidth
          />

          <TextField
            label="کلمه کلیدی (محرک قانون)"
            value={form.value}
            onChange={handleChange("value")}
            error={Boolean(errors.value)}
            helperText={errors.value || "اگر کامنتی شامل این کلمه باشد، پاسخ ارسال می‌شود"}
            fullWidth
          />

          <TextField
            label="متن پاسخ"
            value={form.response}
            onChange={handleChange("response")}
            error={Boolean(errors.response)}
            helperText={errors.response}
            multiline
            rows={4}
            fullWidth
          />
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} color="inherit">
          انصراف
        </Button>

        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={sending}
          sx={{
            borderRadius: 2.5,
            fontWeight: 600,
            boxShadow: "none",

            "&:hover": {
              boxShadow: "none",
            },
          }}
        >
          {sending ? "در حال ذخیره..." : "ذخیره قانون"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CommentRuleDialog;

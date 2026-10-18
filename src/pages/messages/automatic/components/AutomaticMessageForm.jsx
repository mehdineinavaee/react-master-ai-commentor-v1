import { useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";

import EmojiPickerButton from "../../../../components/EmojiPicker";

const emptyForm = {
  title: "",
  trigger_type: "keyword",
  trigger_operator: "contains",
  trigger_value: "",
  action_type: "reply",
  response: "",
  is_active: false,
  priority: 0,
};

const AutomaticMessageForm = ({
  open,
  onClose,
  onSubmit,
  loading = false,
  message = null,
}) => {
  const [form, setForm] = useState(emptyForm);
  const [emojiAnchor, setEmojiAnchor] = useState(null);

  const responseInputRef = useRef(null);

  useEffect(() => {
    if (!open) {
      setEmojiAnchor(null);
      return;
    }

    if (message) {
      setForm({
        title: message.title ?? "",
        trigger_type: message.triggerType ?? "keyword",
        trigger_operator: message.triggerOperator ?? "contains",
        trigger_value: message.triggerValue ?? message.trigger ?? "",
        action_type: message.actionType ?? "reply",
        response: message.response ?? "",
        is_active: Boolean(message.active),
        priority: 0,
      });

      return;
    }

    setForm(emptyForm);
  }, [open, message]);

  const handleChange = (field) => (event) => {
    setForm((current) => ({
      ...current,
      [field]: event.target.value,
    }));
  };

  const handleOpenEmoji = (event) => {
    setEmojiAnchor(event.currentTarget);
  };

  const handleCloseEmoji = () => {
    setEmojiAnchor(null);
  };

  const handleEmojiSelect = (emojiData) => {
    const emoji = emojiData?.emoji;

    if (!emoji) {
      return;
    }

    const input = responseInputRef.current;

    if (!input) {
      setForm((current) => ({
        ...current,
        response: `${current.response}${emoji}`,
      }));

      return;
    }

    const start = input.selectionStart ?? form.response.length;

    const end = input.selectionEnd ?? form.response.length;

    const newResponse =
      form.response.slice(0, start) + emoji + form.response.slice(end);

    setForm((current) => ({
      ...current,
      response: newResponse,
    }));

    requestAnimationFrame(() => {
      const cursorPosition = start + emoji.length;

      input.focus();
      input.setSelectionRange(cursorPosition, cursorPosition);
    });

    handleCloseEmoji();
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSubmit({
      title: form.title.trim(),
      trigger_type: form.trigger_type,
      trigger_operator: form.trigger_operator,
      trigger_value: form.trigger_value.trim(),
      action_type: form.action_type,
      action_config: {
        response: form.response.trim(),
      },
      is_active: form.is_active,
      priority: Number(form.priority) || 0,
    });
  };

  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onClose}
      fullWidth
      maxWidth="sm"
    >
      {" "}
      <form onSubmit={handleSubmit}>
        {" "}
        <DialogTitle>
          {message ? "ویرایش پیام خودکار" : "پیام خودکار جدید"}{" "}
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ pt: 1 }}>
            <TextField
              label="عنوان"
              value={form.title}
              onChange={handleChange("title")}
              fullWidth
              required
            />

            <FormControl fullWidth>
              <InputLabel>نوع فعال‌کننده</InputLabel>

              <Select
                value={form.trigger_type}
                label="نوع فعال‌کننده"
                onChange={handleChange("trigger_type")}
              >
                <MenuItem value="keyword">کلمه کلیدی</MenuItem>

                <MenuItem value="welcome">خوش‌آمدگویی</MenuItem>

                <MenuItem value="any">هر پیام</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>نحوه تطبیق</InputLabel>

              <Select
                value={form.trigger_operator}
                label="نحوه تطبیق"
                onChange={handleChange("trigger_operator")}
              >
                <MenuItem value="contains">شامل عبارت</MenuItem>

                <MenuItem value="equals">دقیقاً برابر</MenuItem>

                <MenuItem value="starts_with">شروع با</MenuItem>

                <MenuItem value="ends_with">پایان با</MenuItem>
              </Select>
            </FormControl>

            <TextField
              label="کلمه یا عبارت فعال‌کننده"
              value={form.trigger_value}
              onChange={handleChange("trigger_value")}
              fullWidth
              required={form.trigger_type === "keyword"}
            />

            <Box sx={{ position: "relative" }}>
              <TextField
                inputRef={responseInputRef}
                label="متن پاسخ"
                value={form.response}
                onChange={handleChange("response")}
                fullWidth
                required
                multiline
                minRows={4}
                placeholder="متن پاسخ خودکار را وارد کنید..."
                sx={{
                  "& .MuiInputBase-input": {
                    paddingBottom: 5,
                  },
                }}
              />

              <Box
                sx={{
                  position: "absolute",
                  right: 8,
                  bottom: 8,
                }}
              >
                <EmojiPickerButton
                  anchorEl={emojiAnchor}
                  onOpen={handleOpenEmoji}
                  onClose={handleCloseEmoji}
                  onEmojiSelect={handleEmojiSelect}
                />
              </Box>
            </Box>

            <TextField
              label="اولویت"
              type="number"
              value={form.priority}
              onChange={handleChange("priority")}
              fullWidth
              slotProps={{
                htmlInput: {
                  min: 0,
                  max: 9999,
                },
              }}
            />
          </Stack>
        </DialogContent>
        <DialogActions
          sx={{
            px: 3,
            pb: 2,
          }}
        >
          <Button onClick={onClose} disabled={loading}>
            انصراف
          </Button>

          <Button type="submit" variant="contained" disabled={loading}>
            {loading
              ? "در حال ذخیره..."
              : message
                ? "ذخیره تغییرات"
                : "ایجاد پیام"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default AutomaticMessageForm;

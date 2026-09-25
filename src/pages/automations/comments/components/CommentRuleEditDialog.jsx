import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Switch,
  TextField,
  FormControlLabel,
} from "@mui/material";

const CommentRuleEditDialog = ({ open, rule, onChange, onClose, onSave }) => {
  if (!rule) return null;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>ویرایش قانون</DialogTitle>

      <DialogContent>
        <Stack spacing={2.5} sx={{ pt: 1 }}>
          <TextField
            fullWidth
            label="عنوان قانون"
            value={rule.title}
            onChange={(event) =>
              onChange({
                ...rule,
                title: event.target.value,
              })
            }
          />

          <TextField
            fullWidth
            label="کلمه کلیدی"
            value={rule.keyword}
            onChange={(event) =>
              onChange({
                ...rule,
                keyword: event.target.value,
              })
            }
          />

          <TextField
            fullWidth
            multiline
            minRows={3}
            label="متن پاسخ"
            value={rule.response}
            onChange={(event) =>
              onChange({
                ...rule,
                response: event.target.value,
              })
            }
          />

          <FormControlLabel
            control={
              <Switch
                checked={rule.active}
                onChange={(event) =>
                  onChange({
                    ...rule,
                    active: event.target.checked,
                  })
                }
              />
            }
            label="قانون فعال باشد"
          />
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose}>انصراف</Button>

        <Button variant="contained" onClick={onSave}>
          ذخیره تغییرات
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CommentRuleEditDialog;

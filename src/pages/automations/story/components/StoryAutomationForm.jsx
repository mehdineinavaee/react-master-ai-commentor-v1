import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Popover,
  Select,
  Stack,
  Switch,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";

import { EmojiEmotionsRounded, SaveRounded } from "@mui/icons-material";

import EmojiPickerButton from "../../../../components/EmojiPicker";

const StoryAutomationForm = ({
  active,
  actionType,
  response,
  responseInputRef,
  emojiAnchor,
  onActiveChange,
  onActionTypeChange,
  onResponseChange,
  onOpenEmoji,
  onCloseEmoji,
  onEmojiSelect,
}) => {
  return (
    <Card
      sx={{
        maxWidth: 850,
        width: "100%",
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
        overflow: "hidden",
      }}
    >
      <CardContent
        sx={{
          p: {
            xs: 2.5,
            sm: 3,
            md: 4,
          },
        }}
      >
        <Stack spacing={3}>
          <Box>
            <Typography variant="h6" fontWeight={700}>
              تنظیمات استوری
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.75 }}
            >
              نوع واکنش و پیام پاسخ خودکار به استوری را تنظیم کنید.
            </Typography>
          </Box>

          <Divider />

          <FormControl fullWidth>
            <InputLabel id="story-action-label">نوع واکنش</InputLabel>

            <Select
              labelId="story-action-label"
              value={actionType}
              label="نوع واکنش"
              onChange={(event) => onActionTypeChange(event.target.value)}
            >
              <MenuItem value="reply">پاسخ به استوری</MenuItem>

              <MenuItem value="reaction">واکنش</MenuItem>
            </Select>
          </FormControl>

          <Box sx={{ position: "relative" }}>
            <TextField
              inputRef={responseInputRef}
              label="پیام پاسخ"
              multiline
              minRows={4}
              fullWidth
              placeholder="متن پاسخ خودکار به استوری را وارد کنید..."
              value={response}
              onChange={(event) => onResponseChange(event.target.value)}
              disabled={actionType !== "reply"}
              sx={{
                "& .MuiInputBase-input": {
                  paddingBottom: 5,
                },
              }}
            />

            <Tooltip title="افزودن ایموجی">
              <span>
                <IconButton
                  size="small"
                  disabled={actionType !== "reply"}
                  onClick={onOpenEmoji}
                  sx={{
                    position: "absolute",
                    right: 10,
                    bottom: 10,
                    color: "text.secondary",
                    bgcolor: "background.paper",
                    "&:hover": {
                      color: "primary.main",
                      bgcolor: "action.hover",
                    },
                  }}
                >
                  <EmojiEmotionsRounded fontSize="small" />
                </IconButton>
              </span>
            </Tooltip>

            <Popover
              open={Boolean(emojiAnchor)}
              anchorEl={emojiAnchor}
              onClose={onCloseEmoji}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
              transformOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
              slotProps={{
                paper: {
                  sx: {
                    mt: 1,
                    borderRadius: 2.5,
                    overflow: "hidden",
                  },
                },
              }}
            >
              <EmojiPickerButton
                anchorEl={emojiAnchor}
                onOpen={onOpenEmoji}
                onClose={onCloseEmoji}
                onEmojiSelect={onEmojiSelect}
              />
            </Popover>
          </Box>

          <Box
            sx={{
              px: 2,
              py: 1.5,
              borderRadius: 2.5,
              bgcolor: "action.hover",
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2,
              }}
            >
              <Box>
                <Typography variant="body2" fontWeight={700}>
                  فعال بودن اتوماسیون
                </Typography>

                <Typography variant="caption" color="text.secondary">
                  پاسخ خودکار به استوری‌ها فعال باشد
                </Typography>
              </Box>

              <Switch
                checked={active}
                onChange={(event) => onActiveChange(event.target.checked)}
              />
            </Box>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              pt: 1,
            }}
          >
            <Button
              variant="contained"
              size="large"
              startIcon={<SaveRounded />}
              sx={{
                borderRadius: 2.5,
                px: 2.5,
                fontWeight: 600,
                boxShadow: "none",
                "&:hover": {
                  boxShadow: "none",
                },
              }}
            >
              ذخیره تنظیمات
            </Button>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default StoryAutomationForm;

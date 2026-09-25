import {
  Box,
  Chip,
  Divider,
  IconButton,
  Stack,
  Switch,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  DeleteOutlineRounded,
  EditRounded,
  MessageRounded,
} from "@mui/icons-material";
const AutomaticMessageItem = ({
  message,
  selected,
  isLast,
  onSelect,
  onToggle,
}) => {
  return (
    <Box>
      <Box
        onClick={() => onSelect(message.id)}
        sx={{
          px: { xs: 2, sm: 2.5, md: 3 },
          py: 2.5,
          cursor: "pointer",
          transition: "background-color 0.2s ease",
          bgcolor: selected ? "action.hover" : "transparent",
          "&:hover": { bgcolor: "action.hover" },
        }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2.5}
          sx={{ alignItems: { xs: "stretch", md: "center" } }}
        >
          {/* Message Icon */}
          <Box
            sx={{
              width: 44,
              height: 44,
              flexShrink: 0,
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: message.active ? "primary.main" : "action.selected",
              color: message.active ? "primary.contrastText" : "text.secondary",
            }}
          >
            <MessageRounded fontSize="small" />
          </Box>
          {/* Content */}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                flexWrap: "wrap",
              }}
            >
              <Typography variant="subtitle1" fontWeight={700}>
                {message.title}
              </Typography>
              <Chip
                label={message.active ? "فعال" : "غیرفعال"}
                size="small"
                color={message.active ? "success" : "default"}
                variant={message.active ? "filled" : "outlined"}
                sx={{ fontWeight: 600, borderRadius: 1.5 }}
              />
            </Box>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.75, lineHeight: 1.8 }}
            >
              {message.response}
            </Typography>
            <Chip
              label={`فعال‌کننده: ${message.trigger}`}
              size="small"
              variant="outlined"
              sx={{ mt: 1.5, borderRadius: 1.5 }}
            />
          </Box>
          {/* Actions */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: { xs: "flex-end", md: "initial" },
              gap: 0.5,
              flexShrink: 0,
            }}
          >
            <Tooltip title={message.active ? "غیرفعال کردن" : "فعال کردن"}>
              <Switch
                checked={message.active}
                size="small"
                onClick={(event) => event.stopPropagation()}
                onChange={(event) => onToggle(message.id, event.target.checked)}
              />
            </Tooltip>
            <Tooltip title="ویرایش">
              <IconButton
                size="small"
                onClick={(event) => {
                  event.stopPropagation();
                  onSelect(message.id);
                }}
                sx={{ color: "text.secondary" }}
              >
                <EditRounded fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="حذف">
              <IconButton
                size="small"
                sx={{ color: "error.main", "&:hover": { bgcolor: "error.50" } }}
              >
                <DeleteOutlineRounded fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Stack>
      </Box>
      {!isLast && <Divider />}
    </Box>
  );
};
export default AutomaticMessageItem;

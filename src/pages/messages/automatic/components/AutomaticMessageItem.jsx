import {
  Box,
  Chip,
  CircularProgress,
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
  onEdit,
  onDelete,
  deleting = false,
}) => {
  return (
    <Box>
      <Box
        onClick={() => onSelect(message.id)}
        sx={{
          px: { xs: 2, sm: 2.5, md: 3 },
          py: 2.5,
          cursor: deleting ? "default" : "pointer",
          transition: "background-color 0.2s ease",
          bgcolor: selected ? "action.hover" : "transparent",
          "&:hover": {
            bgcolor: "action.hover",
          },
        }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2.5}
          sx={{
            alignItems: {
              xs: "stretch",
              md: "center",
            },
          }}
        >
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
            {" "}
            <MessageRounded fontSize="small" />{" "}
          </Box>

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
                sx={{
                  fontWeight: 600,
                  borderRadius: 1.5,
                }}
              />
            </Box>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                mt: 0.75,
                lineHeight: 1.8,
              }}
            >
              {message.response}
            </Typography>

            <Chip
              label={`فعال‌کننده: ${message.trigger}`}
              size="small"
              variant="outlined"
              sx={{
                mt: 1.5,
                borderRadius: 1.5,
              }}
            />
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: {
                xs: "flex-end",
                md: "initial",
              },
              gap: 0.5,
              flexShrink: 0,
            }}
          >
            <Tooltip title={message.active ? "غیرفعال کردن" : "فعال کردن"}>
              <Switch
                checked={message.active}
                size="small"
                disabled={deleting}
                onClick={(event) => {
                  event.stopPropagation();
                }}
                onChange={(event) => {
                  event.stopPropagation();

                  onToggle(message.id, event.target.checked);
                }}
              />
            </Tooltip>

            <Tooltip title="ویرایش">
              <span>
                <IconButton
                  size="small"
                  disabled={deleting}
                  onClick={(event) => {
                    event.stopPropagation();
                    onEdit(message.id);
                  }}
                  sx={{
                    color: "text.secondary",
                  }}
                >
                  <EditRounded fontSize="small" />
                </IconButton>
              </span>
            </Tooltip>

            <Tooltip title="حذف">
              <span>
                <IconButton
                  size="small"
                  disabled={deleting}
                  onClick={(event) => {
                    event.stopPropagation();
                    onDelete(message.id);
                  }}
                  sx={{
                    color: "error.main",
                    "&:hover": {
                      bgcolor: "error.50",
                    },
                  }}
                >
                  {deleting ? (
                    <CircularProgress size={18} />
                  ) : (
                    <DeleteOutlineRounded fontSize="small" />
                  )}
                </IconButton>
              </span>
            </Tooltip>
          </Box>
        </Stack>
      </Box>

      {!isLast && <Divider />}
    </Box>
  );
};

export default AutomaticMessageItem;

import {
  ChatRounded,
  DeleteOutlineRounded,
  EditRounded,
} from "@mui/icons-material";

import {
  Box,
  Chip,
  IconButton,
  Stack,
  Switch,
  Tooltip,
  Typography,
} from "@mui/material";

const AutomaticCommentRuleItem = ({
  rule,
  selected,
  onSelect,
  onToggle,
  onDelete,
}) => {
  return (
    <Box
      onClick={() => onSelect(rule.id)}
      sx={{
        px: { xs: 2, sm: 2.5, md: 3 },
        py: 2.5,
        cursor: "pointer",
        bgcolor: selected ? "action.selected" : "transparent",
        transition: "background-color 0.2s ease",

        "&:hover": {
          bgcolor: "action.hover",
        },
      }}
    >
      <Stack
        direction={{
          xs: "column",
          md: "row",
        }}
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
            bgcolor: rule.active ? "primary.main" : "action.selected",
            color: rule.active ? "primary.contrastText" : "text.secondary",
          }}
        >
          <ChatRounded fontSize="small" />
        </Box>

        <Box
          sx={{
            flex: 1,
            minWidth: 0,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              flexWrap: "wrap",
            }}
          >
            <Typography variant="subtitle1" fontWeight={700}>
              {rule.title}
            </Typography>

            <Chip
              label={rule.active ? "فعال" : "غیرفعال"}
              size="small"
              color={rule.active ? "success" : "default"}
              variant={rule.active ? "filled" : "outlined"}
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
            {rule.description}
          </Typography>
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
          <Tooltip title={rule.active ? "غیرفعال کردن" : "فعال کردن"}>
            <Switch
              checked={rule.active}
              size="small"
              onClick={(event) => event.stopPropagation()}
              onChange={(event) => onToggle(rule.id, event.target.checked)}
            />
          </Tooltip>

          <Tooltip title="ویرایش">
            <IconButton
              size="small"
              onClick={(event) => {
                event.stopPropagation();
                onSelect(rule.id);
              }}
              sx={{
                color: "text.secondary",
              }}
            >
              <EditRounded fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip title="حذف">
            <IconButton
              size="small"
              onClick={(event) => {
                event.stopPropagation();
                onDelete(rule.id);
              }}
              sx={{
                color: "error.main",

                "&:hover": {
                  bgcolor: "error.50",
                },
              }}
            >
              <DeleteOutlineRounded fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </Stack>
    </Box>
  );
};

export default AutomaticCommentRuleItem;

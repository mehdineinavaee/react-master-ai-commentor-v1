import {
  Box,
  Chip,
  IconButton,
  Switch,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  DeleteOutlineRounded,
  EditRounded,
  KeyRounded,
  PlayArrowRounded,
} from "@mui/icons-material";

const AutomationRuleCard = ({ rule, onEdit, onDelete, onToggle }) => {
  return (
    <Box
      sx={{
        p: {
          xs: 2,
          sm: 2.5,
        },
        borderRadius: 2.5,
        border: "1px solid",
        borderColor: "divider",
        bgcolor: "background.paper",
        opacity: rule.active ? 1 : 0.6,
        transition: "opacity 0.2s",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: {
            xs: "flex-start",
            sm: "center",
          },
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box
          sx={{
            minWidth: 0,
            flex: 1,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 0.75,
            }}
          >
            <Chip
              icon={<KeyRounded />}
              label={rule.conditionLabel}
              size="small"
              variant="outlined"
              sx={{
                borderRadius: 1.5,
              }}
            />

            <Typography variant="body2" fontWeight={700} color="text.secondary">
              {rule.operatorLabel}
            </Typography>

            <Chip
              label={rule.valueLabel}
              size="small"
              color="primary"
              sx={{
                borderRadius: 1.5,
                fontWeight: 600,
              }}
            />
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.75,
              mt: 1.25,
            }}
          >
            <PlayArrowRounded
              sx={{
                fontSize: 17,
                color: "primary.main",
              }}
            />

            <Typography variant="body2">{rule.actionLabel}</Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.25,
          }}
        >
          <Tooltip title={rule.active ? "غیرفعال کردن" : "فعال کردن"}>
            <Switch
              size="small"
              checked={rule.active}
              onChange={() => onToggle(rule.id)}
            />
          </Tooltip>

          <Tooltip title="ویرایش">
            <IconButton size="small" onClick={() => onEdit(rule)}>
              <EditRounded fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip title="حذف">
            <IconButton
              size="small"
              color="error"
              onClick={() => onDelete(rule.id)}
            >
              <DeleteOutlineRounded fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
    </Box>
  );
};

export default AutomationRuleCard;

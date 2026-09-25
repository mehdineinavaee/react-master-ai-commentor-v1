import {
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  IconButton,
  Typography,
} from "@mui/material";

import { MoreVertRounded } from "@mui/icons-material";

const AutomationCard = ({ automation, onMenuOpen }) => {
  const Icon = automation.icon;

  return (
    <Card
      sx={{
        height: "100%",
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
        overflow: "hidden",
        transition: "all 0.2s ease",

        "&:hover": {
          borderColor: "primary.main",
          boxShadow: 3,
          transform: "translateY(-2px)",
        },
      }}
    >
      <CardContent
        sx={{
          p: 2.5,
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box
            sx={{
              width: 48,
              height: 48,
              flexShrink: 0,
              borderRadius: 2.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "primary.main",
              color: "primary.contrastText",
            }}
          >
            <Icon sx={{ fontSize: 25 }} />
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
            }}
          >
            <Chip
              label={automation.active ? "فعال" : "غیرفعال"}
              color={automation.active ? "success" : "default"}
              variant={automation.active ? "filled" : "outlined"}
              size="small"
              sx={{
                fontWeight: 600,
                borderRadius: 1.5,
              }}
            />

            <IconButton
              size="small"
              onClick={(event) => onMenuOpen(event, automation)}
              aria-label={`منوی ${automation.title}`}
              sx={{
                color: "text.secondary",
              }}
            >
              <MoreVertRounded />
            </IconButton>
          </Box>
        </Box>

        {/* Content */}
        <Box
          sx={{
            mt: 2.5,
            flex: 1,
          }}
        >
          <Typography variant="subtitle1" fontWeight={700}>
            {automation.title}
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
            نوع اتوماسیون: {automation.type}
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        {/* Footer */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="caption" color="text.secondary">
            وضعیت اجرا
          </Typography>

          <Typography
            variant="body2"
            fontWeight={600}
            color={automation.active ? "success.main" : "text.secondary"}
          >
            {automation.active ? "اتوماسیون فعال است" : "اتوماسیون غیرفعال است"}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default AutomationCard;

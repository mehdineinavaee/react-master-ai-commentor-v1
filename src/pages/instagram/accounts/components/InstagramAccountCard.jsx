import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  IconButton,
  Typography,
} from "@mui/material";

import { Instagram, MoreVertRounded } from "@mui/icons-material";

const InstagramAccountCard = ({ account, onMenuOpen }) => {
  const isActive = account.status === "فعال";

  return (
    <Card
      sx={{
        height: "100%",
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
        transition: "all 0.2s ease",
        overflow: "hidden",
        "&:hover": {
          borderColor: "primary.main",
          boxShadow: 3,
          transform: "translateY(-2px)",
        },
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Avatar
            sx={{
              width: 56,
              height: 56,
              flexShrink: 0,
              background: "linear-gradient(135deg, #833AB4, #E1306C, #F77737)",
            }}
          >
            <Instagram sx={{ fontSize: 28 }} />
          </Avatar>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="subtitle1" fontWeight={700} noWrap>
              {account.name}
            </Typography>

            <Typography
              dir="ltr"
              variant="body2"
              color="text.secondary"
              noWrap
              sx={{
                textAlign: "left",
              }}
            >
              {account.username}
            </Typography>
          </Box>

          <IconButton
            size="small"
            onClick={(event) => onMenuOpen(event, account)}
            aria-label={`منوی ${account.username}`}
            sx={{
              color: "text.secondary",
              flexShrink: 0,
            }}
          >
            <MoreVertRounded />
          </IconButton>
        </Box>

        <Divider sx={{ my: 2.5 }} />

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="body2" color="text.secondary">
            وضعیت اتصال
          </Typography>

          <Chip
            label={account.status}
            size="small"
            color={isActive ? "success" : "default"}
            variant={isActive ? "filled" : "outlined"}
            sx={{
              fontWeight: 600,
              borderRadius: 1.5,
            }}
          />
        </Box>
      </CardContent>
    </Card>
  );
};

export default InstagramAccountCard;

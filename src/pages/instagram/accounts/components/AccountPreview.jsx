import { Box, Button, Chip, Typography } from "@mui/material";

import { Instagram, PersonRounded } from "@mui/icons-material";

import MobilePreview from "../../../../components/MobilePreview";

const AccountPreview = ({ username, description }) => {
  const cleanUsername = username.trim().replace(/^@/, "");

  return (
    <Box
      sx={{
        position: {
          xs: "relative",
          lg: "sticky",
        },
        top: {
          lg: 24,
        },
        display: "flex",
        justifyContent: "center",
        order: {
          xs: -1,
          lg: 0,
        },
      }}
    >
      <MobilePreview height={600}>
        {/* Instagram Header */}
        <Box
          sx={{
            px: 1.5,
            py: 1,
            display: "flex",
            alignItems: "center",
            gap: 1,
            borderBottom: "1px solid",
            borderColor: "divider",
            bgcolor: "background.paper",
          }}
        >
          <Box
            sx={{
              width: 30,
              height: 30,
              flexShrink: 0,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "primary.main",
              color: "primary.contrastText",
            }}
          >
            <PersonRounded sx={{ fontSize: 17 }} />
          </Box>

          <Box
            sx={{
              minWidth: 0,
              flex: 1,
            }}
          >
            <Typography
              noWrap
              sx={{
                fontSize: 11,
                fontWeight: 700,
                lineHeight: 1.4,
              }}
            >
              {cleanUsername || "username"}
            </Typography>

            <Typography
              noWrap
              sx={{
                fontSize: 9,
                color: "text.secondary",
                lineHeight: 1.4,
              }}
            >
              Instagram Account
            </Typography>
          </Box>

          <Chip
            label="اکانت"
            size="small"
            sx={{
              height: 21,
              borderRadius: 1.5,
              fontSize: 8,
              fontWeight: 600,
              "& .MuiChip-label": {
                px: 0.8,
              },
            }}
          />
        </Box>

        {/* Profile */}
        <Box
          dir="rtl"
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            px: 2,
            pt: 4,
          }}
        >
          <Box
            sx={{
              width: 82,
              height: 82,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "primary.main",
              color: "primary.contrastText",
              mb: 1.5,
            }}
          >
            <PersonRounded sx={{ fontSize: 42 }} />
          </Box>

          <Typography
            dir="ltr"
            sx={{
              fontSize: 14,
              fontWeight: 700,
              textAlign: "center",
              maxWidth: "100%",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {cleanUsername ? `@${cleanUsername}` : "@username"}
          </Typography>

          <Typography
            sx={{
              mt: 1,
              px: 1,
              fontSize: 10,
              lineHeight: 1.7,
              color: "text.secondary",
              textAlign: "center",
              minHeight: 34,
              maxWidth: "90%",
            }}
          >
            {description.trim() || "توضیحات اکانت اینستاگرام شما"}
          </Typography>

          <Button
            variant="contained"
            size="small"
            startIcon={<Instagram sx={{ fontSize: 15 }} />}
            sx={{
              mt: 2,
              borderRadius: 2,
              boxShadow: "none",
              "& .MuiButton-endIcon": {
                mr: 0.75,
                ml: 0,
              },
              "&:hover": {
                boxShadow: "none",
              },
            }}
          >
            اتصال اکانت
          </Button>
        </Box>
      </MobilePreview>
    </Box>
  );
};

export default AccountPreview;

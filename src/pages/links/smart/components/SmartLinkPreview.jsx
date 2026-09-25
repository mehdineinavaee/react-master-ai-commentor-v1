import { Box, Button, Chip, Typography } from "@mui/material";

import { LinkRounded, OpenInNewRounded } from "@mui/icons-material";

import MobilePreview from "../../../../components/MobilePreview";

const linkTypes = {
  smart: "Smart Link",
  instagram: "Instagram",
  website: "Website",
};

const SmartLinkPreview = ({ settings }) => {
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
      <MobilePreview>
        <Box
          dir="rtl"
          sx={{
            height: "100%",
            bgcolor: "background.default",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Header */}
          <Box
            sx={{
              px: 1.5,
              py: 1.25,
              display: "flex",
              alignItems: "center",
              gap: 1,
              bgcolor: "background.paper",
              borderBottom: "1px solid",
              borderColor: "divider",
            }}
          >
            <Box
              sx={{
                width: 34,
                height: 34,
                borderRadius: "50%",
                bgcolor: "primary.main",
                color: "primary.contrastText",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <LinkRounded sx={{ fontSize: 20 }} />
            </Box>

            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                لینک هوشمند
              </Typography>

              <Typography
                sx={{
                  fontSize: 10,
                  color: "text.secondary",
                }}
              >
                {linkTypes[settings.type]}
              </Typography>
            </Box>

            <Chip
              label={settings.active ? "فعال" : "غیرفعال"}
              size="small"
              color={settings.active ? "success" : "default"}
              variant={settings.active ? "filled" : "outlined"}
              sx={{
                height: 23,
                borderRadius: 1.5,
                fontSize: 9,
                fontWeight: 600,
              }}
            />
          </Box>

          {/* Link Content */}
          <Box
            sx={{
              flex: 1,
              px: 1.5,
              py: 2,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                boxShadow: 1,
                opacity: settings.active ? 1 : 0.6,
              }}
            >
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  mx: "auto",
                  borderRadius: 2,
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <LinkRounded sx={{ fontSize: 25 }} />
              </Box>

              <Typography
                sx={{
                  mt: 1.5,
                  textAlign: "center",
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                {settings.title || "عنوان لینک"}
              </Typography>

              <Typography
                sx={{
                  mt: 0.75,
                  textAlign: "center",
                  fontSize: 9,
                  color: "text.secondary",
                }}
              >
                برای مشاهده مقصد لینک کلیک کنید
              </Typography>

              <Box
                sx={{
                  mt: 1.5,
                  px: 1.25,
                  py: 1,
                  borderRadius: 1.5,
                  bgcolor: "action.hover",
                }}
              >
                <Typography
                  dir="ltr"
                  sx={{
                    fontSize: 9,
                    color: "text.secondary",
                    wordBreak: "break-all",
                    lineHeight: 1.6,
                  }}
                >
                  {settings.url || "https://example.com"}
                </Typography>
              </Box>

              <Button
                fullWidth
                variant="contained"
                size="small"
                endIcon={<OpenInNewRounded />}
                disabled={!settings.active || !settings.url.trim()}
                sx={{
                  mt: 1.5,
                  borderRadius: 2,
                  minHeight: 34,
                  fontSize: 10,
                  fontWeight: 700,
                  boxShadow: "none",
                  "&:hover": {
                    boxShadow: "none",
                  },
                }}
              >
                باز کردن لینک
              </Button>
            </Box>

            {!settings.active && (
              <Typography
                sx={{
                  mt: 1.5,
                  textAlign: "center",
                  fontSize: 10,
                  color: "text.secondary",
                }}
              >
                این لینک غیرفعال است
              </Typography>
            )}
          </Box>
        </Box>
      </MobilePreview>
    </Box>
  );
};

export default SmartLinkPreview;

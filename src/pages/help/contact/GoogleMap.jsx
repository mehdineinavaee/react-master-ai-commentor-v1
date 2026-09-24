import { Box, Card, CardContent, Divider, Typography } from "@mui/material";

const getMapSrc = (value) => {
  if (!value || typeof value !== "string") {
    return "";
  }

  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return "";
  }

  const iframeSrcMatch = trimmedValue.match(
    /<iframe[^>]+src=["']([^"']+)["']/i,
  );

  if (iframeSrcMatch?.[1]) {
    return iframeSrcMatch[1];
  }

  if (
    trimmedValue.startsWith("http://") ||
    trimmedValue.startsWith("https://")
  ) {
    return trimmedValue;
  }

  return "";
};

const GoogleMap = ({ embedCode = "" }) => {
  const mapSrc = getMapSrc(embedCode);

  if (!mapSrc) {
    return null;
  }

  return (
    <Card
      sx={{
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
        overflow: "hidden",
      }}
    >
      <CardContent
        sx={{
          p: { xs: 2.5, sm: 3, md: 4 },
        }}
      >
        <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
          موقعیت ما
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            lineHeight: 1.8,
            mb: 2,
          }}
        >
          موقعیت مجموعه را روی نقشه مشاهده کنید.
        </Typography>

        <Divider sx={{ mb: 3 }} />

        <Box
          sx={{
            width: "100%",
            height: {
              xs: 280,
              sm: 360,
              md: 420,
            },
            borderRadius: 2.5,
            overflow: "hidden",
            bgcolor: "action.hover",
          }}
        >
          <Box
            component="iframe"
            src={mapSrc}
            title="موقعیت روی نقشه"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            sx={{
              display: "block",
              width: "100%",
              height: "100%",
              border: 0,
            }}
          />
        </Box>
      </CardContent>
    </Card>
  );
};

export default GoogleMap;

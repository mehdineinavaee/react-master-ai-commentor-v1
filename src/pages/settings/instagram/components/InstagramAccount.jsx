import { Box, Stack, Typography } from "@mui/material";
import { CheckCircleRounded } from "@mui/icons-material";

export default function InstagramAccount() {
  return (
    <Box
      dir="rtl"
      sx={{
        mx: 1,
        mt: 1.25,
        p: 1.5,
        borderRadius: 2.5,
        bgcolor: "background.paper",
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
        <Box
          sx={{
            width: 38,
            height: 38,
            flexShrink: 0,
            borderRadius: "50%",
            bgcolor: "primary.main",
            color: "primary.contrastText",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 11,
            fontWeight: 700,
          }}
        >
          IG
        </Box>

        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            pr: 1,
          }}
        >
          <Typography sx={{ fontSize: 10, fontWeight: 700 }}>
            حساب اینستاگرام
          </Typography>

          <Typography
            sx={{
              mt: 0.25,
              fontSize: 8,
              color: "text.secondary",
            }}
          >
            حساب متصل
          </Typography>
        </Box>

        <CheckCircleRounded
          sx={{
            fontSize: 17,
            color: "success.main",
          }}
        />
      </Stack>
    </Box>
  );
}

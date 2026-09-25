import { AutoAwesomeRounded, PersonRounded } from "@mui/icons-material";

import { Box, Stack, Typography } from "@mui/material";

export default function AIChatMessages({ enabled, responseText }) {
  return (
    <Box
      dir="rtl"
      sx={{
        flex: 1,
        minHeight: 0,
        px: 1.25,
        pt: 2,
        overflow: "hidden",
      }}
    >
      <Stack spacing={1.5}>
        <UserMessage />

        <AIMessage enabled={enabled} responseText={responseText} />
      </Stack>
    </Box>
  );
}

function UserMessage() {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "flex-start",
      }}
    >
      <Box
        sx={{
          maxWidth: "82%",
          px: 1.25,
          py: 1,
          borderRadius: "12px 12px 3px 12px",
          bgcolor: "primary.main",
          color: "primary.contrastText",
        }}
      >
        <Stack
          direction="row"
          spacing={0.75}
          sx={{
            alignItems: "center",
            mb: 0.5,
          }}
        >
          <PersonRounded sx={{ fontSize: 12 }} />

          <Typography
            sx={{
              fontSize: 8,
              fontWeight: 700,
            }}
          >
            کاربر
          </Typography>
        </Stack>

        <Typography
          sx={{
            fontSize: 9,
            lineHeight: 1.8,
          }}
        >
          سلام، می‌توانید درباره خدمات شما توضیح بدهید؟
        </Typography>
      </Box>
    </Box>
  );
}

function AIMessage({ enabled, responseText }) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "flex-end",
      }}
    >
      <Box
        sx={{
          maxWidth: "88%",
          px: 1.25,
          py: 1,
          borderRadius: "12px 12px 12px 3px",
          bgcolor: enabled ? "background.paper" : "action.hover",
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <Stack
          direction="row"
          spacing={0.75}
          sx={{
            alignItems: "center",
            mb: 0.5,
          }}
        >
          <AutoAwesomeRounded
            sx={{
              fontSize: 12,
              color: enabled ? "primary.main" : "text.disabled",
            }}
          />

          <Typography
            sx={{
              fontSize: 8,
              fontWeight: 700,
              color: enabled ? "text.primary" : "text.disabled",
            }}
          >
            هوش مصنوعی
          </Typography>
        </Stack>

        <Typography
          sx={{
            fontSize: 9,
            lineHeight: 1.85,
            whiteSpace: "pre-line",
            color: enabled ? "text.primary" : "text.secondary",
          }}
        >
          {responseText}
        </Typography>
      </Box>
    </Box>
  );
}

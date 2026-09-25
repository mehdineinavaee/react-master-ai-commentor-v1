import { Avatar, Box, Typography } from "@mui/material";

import {
  AddRounded,
  CallRounded,
  InfoOutlined,
  MicRounded,
  VideocamRounded,
} from "@mui/icons-material";

import MobilePreview from "../../../../components/MobilePreview";

const DirectAutomationPreview = ({ active, triggerWords, response }) => {
  const words = triggerWords
    .split(",")
    .map((word) => word.trim())
    .filter(Boolean)
    .slice(0, 4);

  return (
    <MobilePreview>
      {/* Header */}
      <Box
        dir="rtl"
        sx={{
          minHeight: 52,
          px: 1.5,
          display: "flex",
          alignItems: "center",
          gap: 1,
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Avatar
          sx={{
            width: 34,
            height: 34,
            fontSize: 12,
            fontWeight: 700,
            bgcolor: "primary.main",
          }}
        >
          M
        </Avatar>

        <Box
          sx={{
            flex: 1,
            minWidth: 0,
          }}
        >
          <Typography
            noWrap
            sx={{
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            My Business
          </Typography>

          <Typography
            noWrap
            sx={{
              fontSize: 9,
              color: active ? "success.main" : "text.secondary",
            }}
          >
            {active ? "فعال" : "غیرفعال"}
          </Typography>
        </Box>

        <CallRounded sx={{ fontSize: 19 }} />
        <VideocamRounded sx={{ fontSize: 19 }} />
        <InfoOutlined sx={{ fontSize: 19 }} />
      </Box>

      {/* Messages */}
      <Box
        sx={{
          flex: 1,
          minHeight: 0,
          px: 1.5,
          py: 2,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mb: 2,
          }}
        >
          <Typography
            sx={{
              px: 1.25,
              py: 0.5,
              borderRadius: 2,
              bgcolor: "action.hover",
              fontSize: 8,
              color: "text.secondary",
            }}
          >
            امروز
          </Typography>
        </Box>

        {/* User message */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-start",
            mb: 1.5,
          }}
        >
          <Box
            sx={{
              maxWidth: "72%",
              px: 1.5,
              py: 1,
              borderRadius: "16px 16px 16px 4px",
              bgcolor: "action.hover",
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <Typography
              sx={{
                fontSize: 10,
                lineHeight: 1.8,
              }}
            >
              سلام، قیمت محصول چنده؟
            </Typography>
          </Box>
        </Box>

        {/* Automation response */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            mb: 1,
          }}
        >
          <Box
            sx={{
              maxWidth: "78%",
              px: 1.5,
              py: 1.25,
              borderRadius: "16px 16px 4px 16px",
              bgcolor: "primary.main",
              color: "primary.contrastText",
              opacity: active ? 1 : 0.5,
              transition: "all 0.2s ease",
            }}
          >
            {response ? (
              response.split("\n").map((line, index) => (
                <Typography
                  key={index}
                  sx={{
                    direction: "ltr",
                    textAlign: "left",
                    fontSize: 10,
                    lineHeight: 1.8,
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {line || "\u00A0"}
                </Typography>
              ))
            ) : (
              <Typography
                sx={{
                  fontSize: 10,
                  opacity: 0.7,
                }}
              >
                متن پاسخ خودکار...
              </Typography>
            )}
          </Box>
        </Box>

        {/* Trigger words */}
        <Box
          dir="rtl"
          sx={{
            mt: "auto",
            pt: 2,
          }}
        >
          <Typography
            sx={{
              fontSize: 8,
              color: "text.secondary",
              textAlign: "center",
              mb: 0.75,
            }}
          >
            کلمات فعال‌کننده
          </Typography>

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: 0.5,
              flexWrap: "wrap",
            }}
          >
            {words.map((word, index) => (
              <Box
                key={`${word}-${index}`}
                sx={{
                  px: 1,
                  py: 0.4,
                  borderRadius: 2,
                  bgcolor: "action.hover",
                  fontSize: 8,
                  color: "text.secondary",
                }}
              >
                {word}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Message input */}
      <Box
        dir="rtl"
        sx={{
          px: 1.25,
          py: 1,
          display: "flex",
          alignItems: "center",
          gap: 0.75,
          borderTop: "1px solid",
          borderColor: "divider",
        }}
      >
        <Box
          sx={{
            width: 25,
            height: 25,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "50%",
            bgcolor: "action.hover",
          }}
        >
          <AddRounded sx={{ fontSize: 16 }} />
        </Box>

        <MicRounded sx={{ fontSize: 18 }} />

        <Box
          sx={{
            flex: 1,
            px: 1.25,
            py: 0.8,
            borderRadius: 4,
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <Typography
            sx={{
              fontSize: 9,
              color: "text.secondary",
            }}
          >
            پیام...
          </Typography>
        </Box>
      </Box>
    </MobilePreview>
  );
};

export default DirectAutomationPreview;

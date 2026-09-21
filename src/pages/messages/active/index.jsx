import {
  Avatar,
  Box,
  Button,
  Card,
  Divider,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { MessageRounded, SendRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const conversations = [
  {
    username: "@ali_shop",
    message: "سلام، قیمت این محصول چنده؟",
  },
  {
    username: "@sara_design",
    message: "لطفاً اطلاعات بیشتری ارسال کنید.",
  },
  {
    username: "@customer_01",
    message: "آیا امکان ارسال دارید؟",
  },
];

const ActiveMessages = () => {
  return (
    <Box>
      <PageHeader
        title="گفتگوهای فعال"
        description="مشاهده و پاسخ به گفتگوهای جاری"
        icon={MessageRounded}
      />

      <Card
        sx={{
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "none",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "280px 1fr",
            },
            minHeight: {
              xs: 600,
              md: 520,
            },
          }}
        >
          {/* Conversations */}
          <Box
            sx={{
              borderLeft: {
                md: "1px solid",
              },
              borderBottom: {
                xs: "1px solid",
                md: "none",
              },
              borderColor: "divider",
              bgcolor: "background.paper",
            }}
          >
            <Box
              sx={{
                px: 2.5,
                py: 2,
              }}
            >
              <Typography variant="subtitle1" fontWeight={700}>
                گفتگوها
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                {conversations.length} گفتگوی فعال
              </Typography>
            </Box>

            <Divider />

            <Stack>
              {conversations.map((item, index) => (
                <Box key={item.username}>
                  <Box
                    sx={{
                      px: 2,
                      py: 1.75,
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                      cursor: "pointer",
                      transition: "background-color 0.2s ease",

                      "&:hover": {
                        bgcolor: "action.hover",
                      },
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 42,
                        height: 42,
                        bgcolor: "action.selected",
                        color: "text.primary",
                        fontWeight: 700,
                        fontSize: "0.9rem",
                      }}
                    >
                      {item.username.charAt(1).toUpperCase()}
                    </Avatar>

                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="subtitle2" fontWeight={700}>
                        {item.username}
                      </Typography>

                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                          display: "block",
                          mt: 0.25,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {item.message}
                      </Typography>
                    </Box>
                  </Box>

                  {index < conversations.length - 1 && <Divider />}
                </Box>
              ))}
            </Stack>
          </Box>

          {/* Conversation */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              minWidth: 0,
            }}
          >
            {/* Header */}
            <Box
              sx={{
                px: {
                  xs: 2,
                  sm: 2.5,
                },
                py: 2,
              }}
            >
              <Typography variant="subtitle1" fontWeight={700}>
                @ali_shop
              </Typography>

              <Typography variant="caption" color="text.secondary">
                گفتگو
              </Typography>
            </Box>

            <Divider />

            {/* Messages */}
            <Box
              sx={{
                flex: 1,
                p: {
                  xs: 2,
                  sm: 3,
                },
                bgcolor: "action.hover",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-start",
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    bgcolor: "background.paper",
                    px: 2,
                    py: 1.5,
                    borderRadius: 2.5,
                    maxWidth: 500,
                    lineHeight: 1.8,
                    border: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  سلام، قیمت این محصول چنده؟
                </Typography>
              </Box>
            </Box>

            <Divider />

            {/* Reply */}
            <Box
              sx={{
                p: {
                  xs: 1.5,
                  sm: 2,
                },
              }}
            >
              <Stack direction="row" spacing={1}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="پیام خود را بنویسید..."
                  slotProps={{
                    htmlInput: {
                      dir: "rtl",
                    },
                  }}
                />

                <IconButton
                  color="primary"
                  sx={{
                    width: 42,
                    height: 42,
                    flexShrink: 0,
                    borderRadius: 2,
                    bgcolor: "primary.main",
                    color: "primary.contrastText",

                    "&:hover": {
                      bgcolor: "primary.dark",
                    },
                  }}
                >
                  <SendRounded fontSize="small" />
                </IconButton>
              </Stack>
            </Box>
          </Box>
        </Box>
      </Card>
    </Box>
  );
};

export default ActiveMessages;

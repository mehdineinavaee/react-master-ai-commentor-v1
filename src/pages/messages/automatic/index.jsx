import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  IconButton,
  Stack,
  Switch,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  AddRounded,
  DeleteOutlineRounded,
  EditRounded,
  MessageRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const messages = [
  {
    id: 1,
    title: "پیام خوش‌آمدگویی",
    trigger: "اولین پیام کاربر",
    response: "سلام، خوشحالیم که به ما پیام دادید.",
    active: true,
  },
  {
    id: 2,
    title: "ارسال لینک خرید",
    trigger: "کلمه خرید",
    response: "برای ثبت سفارش به لینک موجود در بیو مراجعه کنید.",
    active: true,
  },
  {
    id: 3,
    title: "پاسخ خارج از ساعات کاری",
    trigger: "ساعات غیرکاری",
    response: "پیام شما دریافت شد. در اولین فرصت پاسخ خواهیم داد.",
    active: false,
  },
];

const AutomaticMessages = () => {
  return (
    <Box>
      <PageHeader
        title="پیام‌های خودکار"
        description="مدیریت پیام‌های خودکار"
        icon={MessageRounded}
        action={
          <Button
            variant="contained"
            startIcon={<AddRounded />}
            sx={{
              borderRadius: 2.5,
              px: 2,
              py: 1,
              fontWeight: 600,
              boxShadow: "none",

              "&:hover": {
                boxShadow: "none",
              },
            }}
          >
            پیام جدید
          </Button>
        }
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
        <CardContent sx={{ p: 0 }}>
          {messages.map((message, index) => (
            <Box key={message.id}>
              <Box
                sx={{
                  px: { xs: 2, sm: 2.5, md: 3 },
                  py: 2.5,
                  transition: "background-color 0.2s ease",

                  "&:hover": {
                    bgcolor: "action.hover",
                  },
                }}
              >
                <Stack
                  direction={{
                    xs: "column",
                    md: "row",
                  }}
                  spacing={2.5}
                  sx={{
                    alignItems: {
                      xs: "stretch",
                      md: "center",
                    },
                  }}
                >
                  {/* Message Icon */}
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      flexShrink: 0,
                      borderRadius: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: message.active
                        ? "primary.main"
                        : "action.selected",
                      color: message.active
                        ? "primary.contrastText"
                        : "text.secondary",
                    }}
                  >
                    <MessageRounded fontSize="small" />
                  </Box>

                  {/* Content */}
                  <Box
                    sx={{
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        flexWrap: "wrap",
                      }}
                    >
                      <Typography variant="subtitle1" fontWeight={700}>
                        {message.title}
                      </Typography>

                      <Chip
                        label={message.active ? "فعال" : "غیرفعال"}
                        size="small"
                        color={message.active ? "success" : "default"}
                        variant={message.active ? "filled" : "outlined"}
                        sx={{
                          fontWeight: 600,
                          borderRadius: 1.5,
                        }}
                      />
                    </Box>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        mt: 0.75,
                        lineHeight: 1.8,
                      }}
                    >
                      {message.response}
                    </Typography>

                    <Chip
                      label={`فعال‌کننده: ${message.trigger}`}
                      size="small"
                      variant="outlined"
                      sx={{
                        mt: 1.5,
                        borderRadius: 1.5,
                      }}
                    />
                  </Box>

                  {/* Actions */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: {
                        xs: "flex-end",
                        md: "initial",
                      },
                      gap: 0.5,
                      flexShrink: 0,
                    }}
                  >
                    <Tooltip
                      title={message.active ? "غیرفعال کردن" : "فعال کردن"}
                    >
                      <Switch defaultChecked={message.active} size="small" />
                    </Tooltip>

                    <Tooltip title="ویرایش">
                      <IconButton
                        size="small"
                        sx={{
                          color: "text.secondary",
                        }}
                      >
                        <EditRounded fontSize="small" />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="حذف">
                      <IconButton
                        size="small"
                        sx={{
                          color: "error.main",

                          "&:hover": {
                            bgcolor: "error.50",
                          },
                        }}
                      >
                        <DeleteOutlineRounded fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Stack>
              </Box>

              {index < messages.length - 1 && <Divider />}
            </Box>
          ))}
        </CardContent>
      </Card>
    </Box>
  );
};

export default AutomaticMessages;

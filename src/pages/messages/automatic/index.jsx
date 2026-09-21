import { useState } from "react";

import {
  Avatar,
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
  MoreHorizRounded,
  SendRounded,
  DoneAllRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import MobilePreview from "../../../components/MobilePreview";

const initialMessages = [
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
  const [messages, setMessages] = useState(initialMessages);
  const [selectedId, setSelectedId] = useState(initialMessages[0].id);

  const selectedMessage =
    messages.find((message) => message.id === selectedId) || messages[0];

  const handleToggle = (id, checked) => {
    setMessages((current) =>
      current.map((message) =>
        message.id === id
          ? {
              ...message,
              active: checked,
            }
          : message,
      ),
    );
  };

  const handleSelect = (id) => {
    setSelectedId(id);
  };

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

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 1fr) 340px",
          },
          gap: {
            xs: 3,
            lg: 5,
          },
          alignItems: "start",
        }}
      >
        {/* Messages */}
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
                  onClick={() => handleSelect(message.id)}
                  sx={{
                    px: {
                      xs: 2,
                      sm: 2.5,
                      md: 3,
                    },
                    py: 2.5,
                    cursor: "pointer",
                    transition: "background-color 0.2s ease",

                    bgcolor:
                      selectedId === message.id
                        ? "action.hover"
                        : "transparent",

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
                        <Switch
                          checked={message.active}
                          size="small"
                          onClick={(event) => event.stopPropagation()}
                          onChange={(event) =>
                            handleToggle(message.id, event.target.checked)
                          }
                        />
                      </Tooltip>

                      <Tooltip title="ویرایش">
                        <IconButton
                          size="small"
                          onClick={(event) => {
                            event.stopPropagation();
                            handleSelect(message.id);
                          }}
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

        {/* Mobile Preview */}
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
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                bgcolor: "background.default",
                direction: "rtl",
              }}
            >
              {/* Status Bar */}
              <Box
                sx={{
                  px: 2,
                  pt: 1.25,
                  pb: 0.5,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  direction: "ltr",
                }}
              >
                <Typography variant="caption" fontWeight={700}>
                  9:41
                </Typography>

                <Box
                  sx={{
                    width: 86,
                    height: 27,
                    borderRadius: 20,
                    bgcolor: "common.black",
                  }}
                />

                <Typography variant="caption" fontWeight={700}>
                  ● ▰
                </Typography>
              </Box>

              {/* Direct Header */}
              <Box
                sx={{
                  px: 1.5,
                  py: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: "1px solid",
                  borderColor: "divider",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <Avatar
                    sx={{
                      width: 36,
                      height: 36,
                      bgcolor: "primary.main",
                      fontSize: 14,
                    }}
                  >
                    M
                  </Avatar>

                  <Box>
                    <Typography variant="body2" fontWeight={700}>
                      My Business
                    </Typography>

                    <Typography variant="caption" color="text.secondary">
                      آنلاین
                    </Typography>
                  </Box>
                </Box>

                <MoreHorizRounded fontSize="small" />
              </Box>

              {/* Chat */}
              <Box
                sx={{
                  flex: 1,
                  overflow: "hidden",
                  px: 1.5,
                  pt: 2,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    mb: 2,
                  }}
                >
                  <Typography variant="caption" color="text.secondary">
                    امروز
                  </Typography>
                </Box>

                {/* User */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-start",
                    mb: 1.5,
                  }}
                >
                  <Box
                    sx={{
                      maxWidth: "78%",
                      p: 1.25,
                      borderRadius: 2.5,
                      bgcolor: "action.hover",
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        lineHeight: 1.8,
                      }}
                    >
                      {selectedMessage.trigger === "کلمه خرید"
                        ? "سلام، می‌خواهم خرید کنم."
                        : selectedMessage.trigger === "ساعات غیرکاری"
                          ? "سلام، وقتتون بخیر."
                          : "سلام، برای اولین بار پیام می‌دم."}
                    </Typography>
                  </Box>
                </Box>

                {/* Trigger */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    my: 1.5,
                  }}
                >
                  <Chip
                    icon={<MessageRounded />}
                    label={selectedMessage.trigger}
                    size="small"
                    variant="outlined"
                    sx={{
                      borderRadius: 2,
                      fontSize: 11,
                    }}
                  />
                </Box>

                {/* Automatic Message */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    mb: 1,
                  }}
                >
                  <Box
                    sx={{
                      maxWidth: "84%",
                      p: 1.25,
                      borderRadius: 2.5,
                      bgcolor: "primary.main",
                      color: "primary.contrastText",
                      opacity: selectedMessage.active ? 1 : 0.45,
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        lineHeight: 1.8,
                        whiteSpace: "pre-line",
                      }}
                    >
                      {selectedMessage.response}
                    </Typography>

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "flex-end",
                        gap: 0.5,
                        mt: 0.5,
                        opacity: 0.7,
                      }}
                    >
                      <Typography variant="caption">9:41</Typography>

                      <DoneAllRounded
                        sx={{
                          fontSize: 14,
                        }}
                      />
                    </Box>
                  </Box>
                </Box>

                {!selectedMessage.active && (
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{
                      display: "block",
                      textAlign: "center",
                      mt: 1.5,
                    }}
                  >
                    این پیام غیرفعال است
                  </Typography>
                )}
              </Box>

              {/* Input */}
              <Box
                sx={{
                  px: 1.5,
                  py: 1.25,
                  borderTop: "1px solid",
                  borderColor: "divider",
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    flex: 1,
                    height: 40,
                    px: 1.5,
                    borderRadius: 20,
                    display: "flex",
                    alignItems: "center",
                    border: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <Typography variant="caption" color="text.secondary">
                    پیام...
                  </Typography>
                </Box>

                <SendRounded fontSize="small" color="primary" />
              </Box>
            </Box>
          </MobilePreview>
        </Box>
      </Box>
    </Box>
  );
};

export default AutomaticMessages;

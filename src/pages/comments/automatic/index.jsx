import { useState } from "react";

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
  ChatRounded,
  DeleteOutlineRounded,
  EditRounded,
  FavoriteBorderRounded,
  SendRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import MobilePreview from "../../../components/MobilePreview";

const initialRules = [
  {
    id: 1,
    title: "پاسخ به سوالات قیمت",
    description: "وقتی کاربر درباره قیمت سوال کند.",
    active: true,
    trigger: "قیمت محصول چنده؟",
    response:
      "سلام 👋\nقیمت این محصول ۵۹۰ هزار تومان است.\nاگر سوالی داشتید در خدمتم ❤️",
  },
  {
    id: 2,
    title: "پاسخ به تشکر",
    description: "پاسخ خودکار به کامنت‌های تشکر.",
    active: true,
    trigger: "ممنون از شما 🙏",
    response: "خواهش می‌کنیم ❤️\nخوشحالیم که در کنارتون هستیم.",
  },
  {
    id: 3,
    title: "پاسخ خوش‌آمدگویی",
    description: "ارسال پیام برای کامنت‌های جدید.",
    active: false,
    trigger: "سلام 👋",
    response: "سلام و خوش اومدید 🌷\nاز همراهی شما خیلی خوشحالیم.",
  },
];

const AutomaticComments = () => {
  const [rules, setRules] = useState(initialRules);
  const [selectedId, setSelectedId] = useState(initialRules[0].id);

  const selectedRule = rules.find((rule) => rule.id === selectedId) || rules[0];

  const handleToggle = (id, checked) => {
    setRules((current) =>
      current.map((rule) =>
        rule.id === id ? { ...rule, active: checked } : rule,
      ),
    );
  };

  const handleDelete = (id) => {
    setRules((current) => {
      const updated = current.filter((rule) => rule.id !== id);

      if (id === selectedId && updated.length > 0) {
        setSelectedId(updated[0].id);
      }

      return updated;
    });
  };

  return (
    <Box>
      <PageHeader
        title="کامنت‌های خودکار"
        description="مدیریت پاسخ خودکار به کامنت‌ها"
        icon={ChatRounded}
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
            قانون جدید
          </Button>
        }
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 850px) 340px",
          },
          gap: {
            xs: 3,
            lg: 5,
          },
          alignItems: "start",
        }}
      >
        {/* Rules */}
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
            {rules.length === 0 ? (
              <Box
                sx={{
                  py: 6,
                  px: 3,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                }}
              >
                <Typography color="text.secondary">
                  هنوز قانونی برای پاسخ خودکار ثبت نشده است.
                </Typography>
              </Box>
            ) : (
              rules.map((rule, index) => (
                <Box key={rule.id}>
                  <Box
                    onClick={() => setSelectedId(rule.id)}
                    sx={{
                      px: { xs: 2, sm: 2.5, md: 3 },
                      py: 2.5,
                      cursor: "pointer",
                      bgcolor:
                        selectedId === rule.id
                          ? "action.selected"
                          : "transparent",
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
                      {/* Rule Icon */}
                      <Box
                        sx={{
                          width: 44,
                          height: 44,
                          flexShrink: 0,
                          borderRadius: 2,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          bgcolor: rule.active
                            ? "primary.main"
                            : "action.selected",
                          color: rule.active
                            ? "primary.contrastText"
                            : "text.secondary",
                        }}
                      >
                        <ChatRounded fontSize="small" />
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
                            {rule.title}
                          </Typography>

                          <Chip
                            label={rule.active ? "فعال" : "غیرفعال"}
                            size="small"
                            color={rule.active ? "success" : "default"}
                            variant={rule.active ? "filled" : "outlined"}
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
                          {rule.description}
                        </Typography>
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
                          title={rule.active ? "غیرفعال کردن" : "فعال کردن"}
                        >
                          <Switch
                            checked={rule.active}
                            size="small"
                            onClick={(event) => event.stopPropagation()}
                            onChange={(event) =>
                              handleToggle(rule.id, event.target.checked)
                            }
                          />
                        </Tooltip>

                        <Tooltip title="ویرایش">
                          <IconButton
                            size="small"
                            onClick={(event) => {
                              event.stopPropagation();
                              setSelectedId(rule.id);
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
                            onClick={(event) => {
                              event.stopPropagation();
                              handleDelete(rule.id);
                            }}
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

                  {index < rules.length - 1 && <Divider />}
                </Box>
              ))
            )}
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
                bgcolor: "background.default",
                direction: "rtl",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Instagram Header */}
              <Box
                sx={{
                  px: 1.5,
                  py: 1.25,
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
                    width: 34,
                    height: 34,
                    borderRadius: "50%",
                    bgcolor: "primary.main",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "primary.contrastText",
                    fontWeight: 700,
                    fontSize: 13,
                  }}
                >
                  AI
                </Box>

                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    sx={{
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    my_business
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 10,
                      color: "text.secondary",
                    }}
                  >
                    پست جدید
                  </Typography>
                </Box>
              </Box>

              {/* Post */}
              <Box
                sx={{
                  px: 1.5,
                  pt: 1.5,
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    height: 145,
                    borderRadius: 2,
                    bgcolor: "action.selected",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 18,
                      fontWeight: 800,
                      color: "text.secondary",
                    }}
                  >
                    محصول جدید ✨
                  </Typography>
                </Box>

                <Stack
                  direction="row"
                  spacing={1.25}
                  sx={{
                    mt: 1.25,
                    alignItems: "center",
                  }}
                >
                  <FavoriteBorderRounded sx={{ fontSize: 20 }} />

                  <ChatRounded sx={{ fontSize: 20 }} />

                  <SendRounded sx={{ fontSize: 20 }} />
                </Stack>

                {/* Comment */}
                <Box
                  sx={{
                    mt: 1.25,
                    p: 1.25,
                    borderRadius: 2,
                    bgcolor: "action.hover",
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 10,
                      fontWeight: 700,
                    }}
                  >
                    کاربر
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.5,
                      fontSize: 11,
                      lineHeight: 1.8,
                    }}
                  >
                    {selectedRule?.trigger || "کامنت کاربر"}
                  </Typography>
                </Box>

                {/* Automatic Reply */}
                <Box
                  sx={{
                    mt: 1,
                    mr: 2,
                    p: 1.25,
                    borderRadius: 2,
                    bgcolor: selectedRule?.active
                      ? "primary.main"
                      : "action.selected",
                    color: selectedRule?.active
                      ? "primary.contrastText"
                      : "text.secondary",
                    opacity: selectedRule?.active ? 1 : 0.65,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 10,
                      fontWeight: 700,
                    }}
                  >
                    پاسخ خودکار
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.5,
                      fontSize: 11,
                      lineHeight: 1.9,
                      whiteSpace: "pre-line",
                    }}
                  >
                    {selectedRule?.response || ""}
                  </Typography>
                </Box>

                {!selectedRule?.active && (
                  <Typography
                    sx={{
                      mt: 1,
                      textAlign: "center",
                      fontSize: 10,
                      color: "text.secondary",
                    }}
                  >
                    این قانون غیرفعال است
                  </Typography>
                )}
              </Box>
            </Box>
          </MobilePreview>
        </Box>
      </Box>
    </Box>
  );
};

export default AutomaticComments;

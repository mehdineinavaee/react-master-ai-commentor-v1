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
  TextField,
  Typography,
} from "@mui/material";

import {
  AddRounded,
  AlternateEmailRounded,
  ChatBubbleOutlineRounded,
  DeleteOutlineRounded,
  KeyRounded,
  MoreHorizRounded,
  SendRounded,
  SaveRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import MobilePreview from "../../../components/MobilePreview";

const initialKeywords = ["قیمت", "خرید", "سفارش", "اطلاعات", "مشاوره"];

const AutomationKeywords = () => {
  const [keywords, setKeywords] = useState(initialKeywords);
  const [newKeyword, setNewKeyword] = useState("");

  const handleAddKeyword = () => {
    const keyword = newKeyword.trim();

    if (!keyword || keywords.includes(keyword)) {
      return;
    }

    setKeywords((current) => [...current, keyword]);
    setNewKeyword("");
  };

  const handleDeleteKeyword = (keywordToDelete) => {
    setKeywords((current) =>
      current.filter((keyword) => keyword !== keywordToDelete),
    );
  };

  return (
    <Box>
      <PageHeader
        title="کلمات کلیدی"
        description="مدیریت کلمات فعال‌کننده اتوماسیون"
        icon={KeyRounded}
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 900px) 340px",
          },
          gap: {
            xs: 3,
            lg: 5,
          },
          alignItems: "start",
        }}
      >
        {/* Form */}
        <Card
          sx={{
            maxWidth: 900,
            width: "100%",
            borderRadius: 3,
            border: "1px solid",
            borderColor: "divider",
            boxShadow: "none",
            overflow: "hidden",
          }}
        >
          <CardContent
            sx={{
              p: {
                xs: 2.5,
                sm: 3,
                md: 4,
              },
            }}
          >
            <Stack spacing={3}>
              {/* Header */}
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  کلمات فعال
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.75 }}
                >
                  با شناسایی این کلمات، عملیات مربوطه اجرا می‌شود.
                </Typography>
              </Box>

              <Divider />

              {/* Keywords */}
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1,
                }}
              >
                {keywords.map((keyword) => (
                  <Chip
                    key={keyword}
                    label={keyword}
                    variant="outlined"
                    onDelete={() => handleDeleteKeyword(keyword)}
                    sx={{
                      borderRadius: 1.5,
                      fontWeight: 500,
                    }}
                  />
                ))}
              </Box>

              <Divider />

              {/* Add Keyword */}
              <Box>
                <Typography
                  variant="subtitle2"
                  fontWeight={700}
                  sx={{ mb: 1.5 }}
                >
                  افزودن کلمه جدید
                </Typography>

                <Stack
                  direction={{
                    xs: "column",
                    sm: "row",
                  }}
                  spacing={1.5}
                >
                  <TextField
                    fullWidth
                    label="کلمه جدید"
                    placeholder="مثلاً تخفیف"
                    value={newKeyword}
                    onChange={(event) => setNewKeyword(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        handleAddKeyword();
                      }
                    }}
                  />

                  <Button
                    variant="contained"
                    startIcon={<AddRounded />}
                    onClick={handleAddKeyword}
                    sx={{
                      minWidth: {
                        xs: "100%",
                        sm: 120,
                      },
                      borderRadius: 2.5,
                      fontWeight: 600,
                      boxShadow: "none",

                      "&:hover": {
                        boxShadow: "none",
                      },
                    }}
                  >
                    افزودن
                  </Button>
                </Stack>
              </Box>

              <Divider />

              {/* Save */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  pt: 1,
                }}
              >
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<SaveRounded />}
                  sx={{
                    borderRadius: 2.5,
                    px: 2.5,
                    fontWeight: 600,
                    boxShadow: "none",

                    "&:hover": {
                      boxShadow: "none",
                    },
                  }}
                >
                  ذخیره تغییرات
                </Button>
              </Box>
            </Stack>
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
                direction: "ltr",
              }}
            >
              {/* Header */}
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
                      width: 35,
                      height: 35,
                      bgcolor: "primary.main",
                      fontSize: 14,
                    }}
                  >
                    M
                  </Avatar>

                  <Box>
                    <Typography variant="body2" fontWeight={700}>
                      my_business
                    </Typography>

                    <Typography variant="caption" color="text.secondary">
                      پیام‌ها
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

                {/* User Message */}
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
                    <Typography variant="body2" sx={{ lineHeight: 1.8 }}>
                      سلام، قیمت محصول چنده؟
                    </Typography>
                  </Box>
                </Box>

                {/* Trigger Detection */}
                <Box
                  sx={{
                    my: 2,
                    p: 1.25,
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: "divider",
                    bgcolor: "action.hover",
                    direction: "ltr",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.75,
                      mb: 1,
                      direction: "ltr",
                    }}
                  >
                    <KeyRounded
                      sx={{
                        fontSize: 16,
                        color: "primary.main",
                      }}
                    />

                    <Typography
                      variant="caption"
                      fontWeight={700}
                      color="primary.main"
                      sx={{
                        direction: "ltr",
                        textAlign: "left",
                      }}
                    >
                      کلمات فعال‌کننده
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 0.75,
                      direction: "ltr",
                    }}
                  >
                    {keywords.length > 0 ? (
                      keywords.map((keyword) => (
                        <Chip
                          key={keyword}
                          label={keyword}
                          size="small"
                          variant="outlined"
                          sx={{
                            height: 24,
                            borderRadius: 1.5,
                            fontSize: 11,
                            direction: "rtl",

                            "& .MuiChip-label": {
                              direction: "rtl",
                              textAlign: "right",
                              unicodeBidi: "plaintext",
                            },
                          }}
                        />
                      ))
                    ) : (
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                          direction: "rtl",
                          textAlign: "right",
                        }}
                      >
                        هنوز کلمه‌ای اضافه نشده است.
                      </Typography>
                    )}
                  </Box>
                </Box>

                {/* Automation */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    mb: 1.5,
                  }}
                >
                  <Box
                    sx={{
                      maxWidth: "82%",
                      p: 1.25,
                      borderRadius: 2.5,
                      bgcolor: "primary.main",
                      color: "primary.contrastText",
                    }}
                  >
                    <Typography
                      variant="caption"
                      sx={{
                        display: "block",
                        mb: 0.5,
                        opacity: 0.8,
                        direction: "ltr",
                        textAlign: "left",
                      }}
                    >
                      پاسخ خودکار
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        direction: "rtl",
                        textAlign: "right",
                        lineHeight: 1.8,
                        unicodeBidi: "plaintext",
                      }}
                    >
                      کلمه «قیمت» شناسایی شد.
                    </Typography>
                  </Box>
                </Box>
              </Box>

              {/* Message Input */}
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
                    bgcolor: "action.hover",
                  }}
                >
                  <Typography variant="caption" color="text.secondary">
                    پیام...
                  </Typography>
                </Box>

                <SendRounded fontSize="small" color="primary" />
              </Box>

              {/* Home Indicator */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  pb: 1,
                }}
              >
                <Box
                  sx={{
                    width: 90,
                    height: 4,
                    borderRadius: 4,
                    bgcolor: "text.primary",
                    opacity: 0.7,
                  }}
                />
              </Box>
            </Box>
          </MobilePreview>
        </Box>
      </Box>
    </Box>
  );
};

export default AutomationKeywords;

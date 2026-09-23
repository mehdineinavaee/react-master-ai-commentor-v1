import { useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import {
  AddRounded,
  Instagram,
  MoreHorizRounded,
  PersonRounded,
  RuleRounded,
  SaveRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import MobilePreview from "../../../components/MobilePreview";

const CommentRules = () => {
  const [condition, setCondition] = useState("contains");
  const [keyword, setKeyword] = useState("");
  const [action, setAction] = useState("reply");
  const [response, setResponse] = useState("");

  const conditionLabels = {
    contains: "شامل عبارت",
    starts: "شروع با عبارت",
    exact: "عبارت دقیق",
  };

  const actionLabels = {
    reply: "ارسال پاسخ",
    hide: "مخفی کردن کامنت",
    delete: "حذف کامنت",
  };

  const previewKeyword = keyword.trim() || "قیمت";

  return (
    <Box>
      <PageHeader
        title="قوانین کامنت"
        description="تعریف قوانین برای مدیریت کامنت‌ها"
        icon={RuleRounded}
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
        {/* Form */}
        <Card
          sx={{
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
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  ایجاد قانون
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.75 }}
                >
                  شرط و عملیاتی که هنگام شناسایی کامنت اجرا می‌شود را مشخص کنید.
                </Typography>
              </Box>

              <Divider />

              {/* Condition */}
              <FormControl fullWidth>
                <InputLabel id="comment-condition-label">نوع شرط</InputLabel>

                <Select
                  labelId="comment-condition-label"
                  value={condition}
                  onChange={(event) => setCondition(event.target.value)}
                  label="نوع شرط"
                >
                  <MenuItem value="contains">شامل عبارت</MenuItem>
                  <MenuItem value="starts">شروع با عبارت</MenuItem>
                  <MenuItem value="exact">عبارت دقیق</MenuItem>
                </Select>
              </FormControl>

              {/* Keyword */}
              <TextField
                label="عبارت مورد نظر"
                placeholder="مثلاً قیمت"
                fullWidth
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
              />

              {/* Action */}
              <FormControl fullWidth>
                <InputLabel id="comment-action-label">عملیات</InputLabel>

                <Select
                  labelId="comment-action-label"
                  value={action}
                  onChange={(event) => setAction(event.target.value)}
                  label="عملیات"
                >
                  <MenuItem value="reply">ارسال پاسخ</MenuItem>
                  <MenuItem value="hide">مخفی کردن کامنت</MenuItem>
                  <MenuItem value="delete">حذف کامنت</MenuItem>
                </Select>
              </FormControl>

              {/* Response */}
              <TextField
                label="متن پاسخ"
                placeholder="متن پاسخ خودکار را وارد کنید..."
                multiline
                minRows={4}
                fullWidth
                disabled={action !== "reply"}
                value={response}
                onChange={(event) => setResponse(event.target.value)}
              />

              <Divider />

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-start",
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
                  ذخیره قانون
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
            {/* Instagram Header */}
            <Box
              dir="rtl"
              sx={{
                px: 1.5,
                py: 1,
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
                  width: 30,
                  height: 30,
                  flexShrink: 0,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                }}
              >
                <PersonRounded sx={{ fontSize: 17 }} />
              </Box>

              <Box
                sx={{
                  flex: 1,
                  minWidth: 0,
                }}
              >
                <Typography
                  sx={{
                    fontSize: 10,
                    fontWeight: 700,
                    lineHeight: 1.4,
                  }}
                >
                  پیج اینستاگرام
                </Typography>

                <Typography
                  sx={{
                    fontSize: 8,
                    color: "text.secondary",
                    lineHeight: 1.4,
                  }}
                >
                  پست جدید
                </Typography>
              </Box>

              <MoreHorizRounded
                sx={{
                  fontSize: 18,
                  color: "text.secondary",
                }}
              />
            </Box>

            {/* Post */}
            <Box
              sx={{
                width: "100%",
                aspectRatio: "1 / 1",
                bgcolor: "action.hover",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Instagram
                sx={{
                  fontSize: 48,
                  color: "text.disabled",
                }}
              />
            </Box>

            {/* Comment Section */}
            <Box
              dir="rtl"
              sx={{
                px: 1.5,
                pt: 1.5,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 1,
                }}
              >
                <Box
                  sx={{
                    width: 25,
                    height: 25,
                    flexShrink: 0,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: "action.selected",
                    color: "text.secondary",
                  }}
                >
                  <PersonRounded sx={{ fontSize: 14 }} />
                </Box>

                <Box
                  sx={{
                    flex: 1,
                    minWidth: 0,
                  }}
                >
                  <Typography
                    component="span"
                    sx={{
                      fontSize: 9,
                      fontWeight: 700,
                      mr: 0.5,
                    }}
                  >
                    user_example
                  </Typography>

                  <Typography
                    component="span"
                    sx={{
                      fontSize: 9,
                      lineHeight: 1.7,
                    }}
                  >
                    {previewKeyword}
                  </Typography>

                  <Typography
                    sx={{
                      mt: 0.25,
                      fontSize: 7,
                      color: "text.disabled",
                    }}
                  >
                    همین الان
                  </Typography>
                </Box>
              </Box>

              {/* Rule */}
              <Box
                sx={{
                  mt: 2,
                  p: 1.25,
                  borderRadius: 2,
                  bgcolor: "background.paper",
                  border: "1px solid",
                  borderColor: "divider",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1,
                    mb: 0.75,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 8,
                      fontWeight: 700,
                    }}
                  >
                    قانون فعال
                  </Typography>

                  <Chip
                    label={conditionLabels[condition]}
                    size="small"
                    sx={{
                      height: 20,
                      borderRadius: 1.5,
                      fontSize: 7,
                      "& .MuiChip-label": {
                        px: 0.7,
                      },
                    }}
                  />
                </Box>

                <Typography
                  sx={{
                    fontSize: 8,
                    color: "text.secondary",
                  }}
                >
                  اگر کامنت {conditionLabels[condition]} «{previewKeyword}»
                  باشد:
                </Typography>

                <Typography
                  sx={{
                    mt: 0.75,
                    fontSize: 8,
                    fontWeight: 600,
                    color: "primary.main",
                  }}
                >
                  {actionLabels[action]}
                </Typography>

                {action === "reply" && (
                  <Box
                    sx={{
                      mt: 0.75,
                      p: 0.9,
                      borderRadius: 1.5,
                      bgcolor: "action.hover",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: 8,
                        lineHeight: 1.7,
                        color: response.trim()
                          ? "text.primary"
                          : "text.disabled",
                      }}
                    >
                      {response.trim() ||
                        "متن پاسخ خودکار شما اینجا نمایش داده می‌شود..."}
                    </Typography>
                  </Box>
                )}
              </Box>
            </Box>
          </MobilePreview>
        </Box>
      </Box>
    </Box>
  );
};

export default CommentRules;

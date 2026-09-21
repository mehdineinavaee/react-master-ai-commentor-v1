import { useState } from "react";

import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";

import {
  AutoAwesomeRounded,
  ArrowBackRounded,
  FavoriteBorderRounded,
  ChatBubbleOutlineRounded,
  SendRounded,
  BookmarkBorderRounded,
  MoreHorizRounded,
  SaveRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import MobilePreview from "../../../components/MobilePreview";

const AutomationCreate = () => {
  const [enabled, setEnabled] = useState(true);

  const [name, setName] = useState("");

  const [description, setDescription] = useState("");

  const [automationType, setAutomationType] = useState("comment");

  const [instagramAccount, setInstagramAccount] = useState("1");

  const accountUsername =
    instagramAccount === "1" ? "@my_business" : "@my_shop";

  const automationTypeLabel = {
    comment: "کامنت",
    direct: "دایرکت",
    story: "استوری",
    mention: "منشن",
    keyword: "کلمه کلیدی",
  };

  return (
    <Box>
      <PageHeader
        title="ایجاد اتوماسیون"
        description="یک فرآیند خودکار جدید ایجاد کنید"
        icon={AutoAwesomeRounded}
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
        {/* =====================================================
            FORM
        ====================================================== */}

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
              {/* Header */}

              <Box>
                <Typography variant="h6" fontWeight={700}>
                  اطلاعات اصلی
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mt: 0.75,
                  }}
                >
                  اطلاعات و تنظیمات اتوماسیون جدید را وارد کنید.
                </Typography>
              </Box>

              <Divider />

              {/* Name */}

              <TextField
                fullWidth
                required
                label="نام اتوماسیون"
                placeholder="مثلاً پاسخ خودکار به کامنت"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />

              {/* Description */}

              <TextField
                fullWidth
                multiline
                minRows={3}
                label="توضیحات"
                placeholder="توضیح کوتاهی درباره این اتوماسیون..."
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />

              {/* Automation Type */}

              <FormControl fullWidth>
                <InputLabel id="automation-type-label">
                  نوع اتوماسیون
                </InputLabel>

                <Select
                  labelId="automation-type-label"
                  label="نوع اتوماسیون"
                  value={automationType}
                  onChange={(event) => setAutomationType(event.target.value)}
                >
                  <MenuItem value="comment">کامنت</MenuItem>

                  <MenuItem value="direct">دایرکت</MenuItem>

                  <MenuItem value="story">استوری</MenuItem>

                  <MenuItem value="mention">منشن</MenuItem>

                  <MenuItem value="keyword">کلمه کلیدی</MenuItem>
                </Select>
              </FormControl>

              {/* Instagram Account */}

              <FormControl fullWidth>
                <InputLabel id="instagram-account-label">
                  اکانت اینستاگرام
                </InputLabel>

                <Select
                  labelId="instagram-account-label"
                  label="اکانت اینستاگرام"
                  value={instagramAccount}
                  onChange={(event) => setInstagramAccount(event.target.value)}
                >
                  <MenuItem value="1">@my_business</MenuItem>

                  <MenuItem value="2">@my_shop</MenuItem>
                </Select>
              </FormControl>

              {/* Status */}

              <Box
                sx={{
                  px: 2,
                  py: 1.5,
                  borderRadius: 2.5,
                  bgcolor: "action.hover",
                  border: "1px solid",
                  borderColor: "divider",
                }}
              >
                <FormControlLabel
                  sx={{
                    m: 0,
                    width: "100%",
                    justifyContent: "space-between",
                  }}
                  labelPlacement="start"
                  control={
                    <Switch
                      checked={enabled}
                      onChange={(event) => setEnabled(event.target.checked)}
                    />
                  }
                  label={
                    <Box>
                      <Typography variant="body2" fontWeight={600}>
                        فعال‌سازی اتوماسیون
                      </Typography>

                      <Typography variant="caption" color="text.secondary">
                        اتوماسیون پس از ذخیره فعال باشد
                      </Typography>
                    </Box>
                  }
                />
              </Box>

              {/* Actions */}

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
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
                  ذخیره اتوماسیون
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<ArrowBackRounded />}
                  sx={{
                    borderRadius: 2.5,
                    px: 2.5,
                    fontWeight: 600,
                  }}
                >
                  بازگشت
                </Button>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        {/* =====================================================
            MOBILE PREVIEW
        ====================================================== */}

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
          <MobilePreview width={320} height={650}>
            {/* Status bar */}

            <Box
              sx={{
                height: 42,
                px: 2.5,
                pt: 1.5,

                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",

                direction: "ltr",
              }}
            >
              <Typography
                sx={{
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                9:41
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                }}
              >
                <Box
                  sx={{
                    width: 14,
                    height: 7,
                    borderRadius: 1,
                    border: "1px solid",
                    borderColor: "text.primary",
                    position: "relative",
                  }}
                >
                  <Box
                    sx={{
                      position: "absolute",
                      left: 1,
                      top: 1,
                      bottom: 1,
                      width: "70%",
                      borderRadius: 0.5,
                      bgcolor: "text.primary",
                    }}
                  />
                </Box>
              </Box>
            </Box>

            {/* Instagram Header */}

            <Box
              sx={{
                height: 52,
                px: 1.75,

                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",

                borderBottom: "1px solid",
                borderColor: "divider",
              }}
            >
              <Typography
                sx={{
                  fontSize: 18,
                  fontWeight: 800,
                }}
              >
                Instagram
              </Typography>

              <MoreHorizRounded
                sx={{
                  fontSize: 22,
                }}
              />
            </Box>

            {/* Profile */}

            <Box
              sx={{
                px: 1.75,
                py: 1.5,

                display: "flex",
                alignItems: "center",
                gap: 1.25,
              }}
            >
              <Avatar
                sx={{
                  width: 38,
                  height: 38,
                  fontSize: 14,
                  fontWeight: 700,
                  bgcolor: "primary.main",
                }}
              >
                {accountUsername.charAt(1).toUpperCase()}
              </Avatar>

              <Box
                sx={{
                  minWidth: 0,
                  flex: 1,
                }}
              >
                <Typography
                  noWrap
                  sx={{
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  {accountUsername}
                </Typography>

                <Typography
                  noWrap
                  sx={{
                    fontSize: 10,
                    color: "text.secondary",
                  }}
                >
                  اتوماسیون فعال
                </Typography>
              </Box>
            </Box>

            {/* Post */}

            <Box
              sx={{
                mx: 1.75,

                height: 245,

                borderRadius: 2.5,

                bgcolor: "action.hover",

                display: "flex",
                alignItems: "center",
                justifyContent: "center",

                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  textAlign: "center",
                  px: 2,
                }}
              >
                <AutoAwesomeRounded
                  sx={{
                    fontSize: 42,
                    color: "primary.main",
                    mb: 1,
                  }}
                />

                <Typography
                  sx={{
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                >
                  {name || "نام اتوماسیون"}
                </Typography>

                <Typography
                  sx={{
                    mt: 0.75,
                    fontSize: 10,
                    lineHeight: 1.8,
                    color: "text.secondary",
                  }}
                >
                  {description ||
                    "توضیحات اتوماسیون در این قسمت نمایش داده می‌شود."}
                </Typography>
              </Box>
            </Box>

            {/* Actions */}

            <Box
              sx={{
                px: 1.75,
                py: 1.25,

                display: "flex",
                alignItems: "center",
                gap: 1.5,
              }}
            >
              <FavoriteBorderRounded sx={{ fontSize: 21 }} />

              <ChatBubbleOutlineRounded sx={{ fontSize: 21 }} />

              <SendRounded sx={{ fontSize: 21 }} />

              <Box sx={{ flex: 1 }} />

              <BookmarkBorderRounded sx={{ fontSize: 21 }} />
            </Box>

            {/* Automation info */}

            <Box
              sx={{
                px: 1.75,
              }}
            >
              <Box
                sx={{
                  px: 1.5,
                  py: 1.25,

                  borderRadius: 2,

                  bgcolor: "action.hover",

                  border: "1px solid",
                  borderColor: "divider",
                }}
              >
                <Typography
                  sx={{
                    fontSize: 10,
                    color: "text.secondary",
                  }}
                >
                  نوع اتوماسیون
                </Typography>

                <Typography
                  sx={{
                    mt: 0.35,
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  {automationTypeLabel[automationType]}
                </Typography>
              </Box>

              <Typography
                sx={{
                  mt: 1,
                  fontSize: 9,
                  color: enabled ? "success.main" : "text.secondary",
                  textAlign: "center",
                }}
              >
                {enabled ? "● اتوماسیون فعال است" : "● اتوماسیون غیرفعال است"}
              </Typography>
            </Box>

            {/* Bottom navigation */}

            <Box
              sx={{
                mt: "auto",

                minHeight: 48,

                px: 2,

                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",

                borderTop: "1px solid",
                borderColor: "divider",
              }}
            >
              <Box
                sx={{
                  width: 18,
                  height: 18,
                  borderRadius: 1,
                  bgcolor: "text.primary",
                }}
              />

              <Box
                sx={{
                  width: 18,
                  height: 18,
                  border: "1.5px solid",
                  borderColor: "text.primary",
                  borderRadius: "50%",
                }}
              />

              <Box
                sx={{
                  width: 18,
                  height: 18,
                  border: "1.5px solid",
                  borderColor: "text.primary",
                  borderRadius: 1,
                }}
              />

              <Avatar
                sx={{
                  width: 21,
                  height: 21,
                }}
              />
            </Box>
          </MobilePreview>
        </Box>
      </Box>
    </Box>
  );
};

export default AutomationCreate;

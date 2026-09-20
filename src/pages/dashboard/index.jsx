import React, { useMemo } from "react";
import {
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  IconButton,
  LinearProgress,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import {
  AutoAwesomeOutlined,
  ChatBubbleOutlineOutlined,
  CommentOutlined,
  MoreVertOutlined,
  Instagram,
  PeopleOutlineOutlined,
  SmartToyOutlined,
  TrendingUpOutlined,
  VisibilityOutlined,
  BoltOutlined,
} from "@mui/icons-material";

// ============================================================
// Fake Data
// ============================================================

const instagramAccounts = [
  {
    id: 1,
    username: "@masterit",
    name: "Master It",
    followers: 12480,
    messages: 428,
    comments: 312,
    status: "active",
  },
  {
    id: 2,
    username: "@masterit_ai",
    name: "Master It AI",
    followers: 8450,
    messages: 356,
    comments: 248,
    status: "active",
  },
  {
    id: 3,
    username: "@masterit_academy",
    name: "Master It Academy",
    followers: 5280,
    messages: 214,
    comments: 186,
    status: "active",
  },
];

const automationStats = [
  {
    title: "دایرکت‌های خودکار",
    value: "1,284",
    change: "+18.4%",
    icon: <ChatBubbleOutlineOutlined />,
  },
  {
    title: "کامنت‌های پردازش‌شده",
    value: "846",
    change: "+12.8%",
    icon: <CommentOutlined />,
  },
  {
    title: "پاسخ‌های AI",
    value: "532",
    change: "+24.6%",
    icon: <SmartToyOutlined />,
  },
  {
    title: "کاربران جدید",
    value: "376",
    change: "+9.2%",
    icon: <PeopleOutlineOutlined />,
  },
];

const recentActivities = [
  {
    id: 1,
    type: "comment",
    title: "کامنت جدید پردازش شد",
    description: "کاربر «محمد» کلمه «1» را ارسال کرد.",
    time: "۲ دقیقه پیش",
    status: "موفق",
  },
  {
    id: 2,
    type: "message",
    title: "دایرکت خودکار ارسال شد",
    description: "اطلاعات دوره Python برای کاربر ارسال شد.",
    time: "۵ دقیقه پیش",
    status: "موفق",
  },
  {
    id: 3,
    type: "ai",
    title: "AI به یک پیام پاسخ داد",
    description: "پاسخ توسط دستیار هوشمند تولید شد.",
    time: "۱۲ دقیقه پیش",
    status: "موفق",
  },
  {
    id: 4,
    type: "automation",
    title: "اتوماسیون اجرا شد",
    description: "اتوماسیون «دریافت کاتالوگ» اجرا شد.",
    time: "۱۸ دقیقه پیش",
    status: "موفق",
  },
];

const activeAutomations = [
  {
    id: 1,
    title: "ارسال کاتالوگ",
    trigger: "کلمه کلیدی: 1",
    executions: 428,
    enabled: true,
  },
  {
    id: 2,
    title: "اطلاعات دوره Python",
    trigger: "کلمه کلیدی: python",
    executions: 312,
    enabled: true,
  },
  {
    id: 3,
    title: "پاسخ هوشمند AI",
    trigger: "پیام دریافتی",
    executions: 184,
    enabled: true,
  },
];

// ============================================================
// Helper Components
// ============================================================

const StatCard = ({ title, value, change, icon }) => {
  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        backgroundColor: "background.paper",
        transition: "all 0.2s ease",

        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: (theme) => theme.shadow?.sm || 2,
        },
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Stack
          direction="row"
          spacing={2}
          sx={{
            alignItems: "flex-start",
            justifyContent: "space-between",
          }}
        >
          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              {title}
            </Typography>

            <Typography
              variant="h4"
              fontWeight={700}
              sx={{
                lineHeight: 1.2,
                mb: 1,
              }}
            >
              {value}
            </Typography>

            <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
              <TrendingUpOutlined fontSize="small" color="success" />

              <Typography
                variant="caption"
                color="success.main"
                fontWeight={600}
              >
                {change}
              </Typography>

              <Typography variant="caption" color="text.secondary">
                نسبت به ماه قبل
              </Typography>
            </Stack>
          </Box>

          <Box
            sx={{
              width: 46,
              height: 46,
              borderRadius: 2.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "primary.main",
              color: "primary.contrastText",
            }}
          >
            {icon}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};

// ============================================================
// Dashboard
// ============================================================

const Dashboard = () => {
  const totalFollowers = useMemo(
    () =>
      instagramAccounts.reduce(
        (total, account) => total + account.followers,
        0,
      ),
    [],
  );

  return (
    <Box
      sx={{
        width: "100%",
        pb: 4,
      }}
    >
      {/* ======================================================
          Header
      ====================================================== */}

      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight={700} sx={{ mb: 0.75 }}>
          داشبورد
        </Typography>

        <Typography variant="body2" color="text.secondary">
          نمای کلی عملکرد حساب‌های اینستاگرام و اتوماسیون‌های شما
        </Typography>
      </Box>

      {/* ======================================================
          Statistics
      ====================================================== */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: 2,
          mb: 3,
        }}
      >
        {automationStats.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={item.value}
            change={item.change}
            icon={item.icon}
          />
        ))}
      </Box>

      {/* ======================================================
          Main Content
      ====================================================== */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 2fr) minmax(320px, 1fr)",
          },
          gap: 2,
          mb: 3,
        }}
      >
        {/* ====================================================
            Automation Activity
        ==================================================== */}

        <Card
          elevation={0}
          sx={{
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 3,
          }}
        >
          <CardContent sx={{ p: 2.5 }}>
            <Stack
              direction="row"
              sx={{
                mb: 2.5,
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  فعالیت اتوماسیون‌ها
                </Typography>

                <Typography variant="caption" color="text.secondary">
                  عملکرد ۷ روز اخیر
                </Typography>
              </Box>

              <IconButton size="small">
                <MoreVertOutlined fontSize="small" />
              </IconButton>
            </Stack>

            {/* Fake Chart */}

            <Box
              sx={{
                height: 260,
                display: "flex",
                alignItems: "flex-end",
                gap: {
                  xs: 0.75,
                  sm: 1.5,
                },
                px: 1,
                pb: 2,
              }}
            >
              {[35, 52, 44, 68, 58, 82, 74].map((value, index) => (
                <Box
                  key={index}
                  sx={{
                    flex: 1,
                    height: `${value}%`,
                    minHeight: 20,
                    borderRadius: "8px 8px 3px 3px",
                    backgroundColor: "primary.main",
                    opacity: 0.9,
                    transition: "all 0.2s ease",

                    "&:hover": {
                      opacity: 1,
                      transform: "scaleY(1.03)",
                    },
                  }}
                />
              ))}
            </Box>

            <Stack
              direction="row"
              sx={{
                px: 1,
                justifyContent: "space-between",
              }}
            >
              {[
                "شنبه",
                "یکشنبه",
                "دوشنبه",
                "سه‌شنبه",
                "چهارشنبه",
                "پنجشنبه",
                "جمعه",
              ].map((day) => (
                <Typography key={day} variant="caption" color="text.secondary">
                  {day}
                </Typography>
              ))}
            </Stack>
          </CardContent>
        </Card>

        {/* ====================================================
            AI Overview
        ==================================================== */}

        <Card
          elevation={0}
          sx={{
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 3,
            overflow: "hidden",
          }}
        >
          <CardContent sx={{ p: 2.5 }}>
            <Stack
              direction="row"
              spacing={1.5}
              sx={{
                mb: 2.5,
                alignItems: "center",
              }}
            >
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "secondary.main",
                  color: "secondary.contrastText",
                }}
              >
                <AutoAwesomeOutlined />
              </Box>

              <Box>
                <Typography variant="h6" fontWeight={700}>
                  هوش مصنوعی
                </Typography>

                <Typography variant="caption" color="text.secondary">
                  عملکرد دستیار هوشمند
                </Typography>
              </Box>
            </Stack>

            <Box sx={{ mb: 2.5 }}>
              <Stack
                direction="row"
                sx={{
                  mb: 1,
                  justifyContent: "space-between",
                }}
              >
                <Typography variant="body2">پاسخ‌های موفق</Typography>

                <Typography variant="body2" fontWeight={700}>
                  87%
                </Typography>
              </Stack>

              <LinearProgress
                variant="determinate"
                value={87}
                sx={{
                  height: 8,
                  borderRadius: 10,
                }}
              />
            </Box>

            <Stack spacing={1.5}>
              <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                <Typography variant="body2" color="text.secondary">
                  پیام‌های تحلیل‌شده
                </Typography>

                <Typography fontWeight={600}>1,842</Typography>
              </Stack>

              <Divider />

              <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                <Typography variant="body2" color="text.secondary">
                  پاسخ‌های تولیدشده
                </Typography>

                <Typography fontWeight={600}>1,284</Typography>
              </Stack>

              <Divider />

              <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                <Typography variant="body2" color="text.secondary">
                  میانگین زمان پاسخ
                </Typography>

                <Typography fontWeight={600}>2.4 ثانیه</Typography>
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      </Box>

      {/* ======================================================
          Instagram Accounts
      ====================================================== */}

      <Card
        elevation={0}
        sx={{
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 3,
          mb: 3,
        }}
      >
        <CardContent sx={{ p: 0 }}>
          <Box sx={{ p: 2.5 }}>
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  حساب‌های اینستاگرام
                </Typography>

                <Typography variant="caption" color="text.secondary">
                  {instagramAccounts.length} حساب متصل
                  {" • "}
                  {totalFollowers.toLocaleString("fa-IR")} دنبال‌کننده
                </Typography>
              </Box>

              <IconButton size="small">
                <MoreVertOutlined fontSize="small" />
              </IconButton>
            </Stack>
          </Box>

          <Divider />

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>حساب</TableCell>

                  <TableCell>دنبال‌کنندگان</TableCell>

                  <TableCell>دایرکت</TableCell>

                  <TableCell>کامنت</TableCell>

                  <TableCell>وضعیت</TableCell>

                  <TableCell align="right">عملیات</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {instagramAccounts.map((account) => (
                  <TableRow key={account.id} hover>
                    <TableCell>
                      <Stack
                        direction="row"
                        sx={{ alignItems: "center" }}
                        spacing={1.5}
                      >
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            backgroundColor: "primary.main",
                            color: "primary.contrastText",
                          }}
                        >
                          <Instagram fontSize="small" />
                        </Box>

                        <Box>
                          <Typography variant="body2" fontWeight={600}>
                            {account.name}
                          </Typography>

                          <Typography variant="caption" color="text.secondary">
                            {account.username}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>

                    <TableCell>
                      {account.followers.toLocaleString("fa-IR")}
                    </TableCell>

                    <TableCell>
                      {account.messages.toLocaleString("fa-IR")}
                    </TableCell>

                    <TableCell>
                      {account.comments.toLocaleString("fa-IR")}
                    </TableCell>

                    <TableCell>
                      <Chip
                        label="فعال"
                        size="small"
                        color="success"
                        variant="outlined"
                      />
                    </TableCell>

                    <TableCell align="right">
                      <IconButton size="small">
                        <VisibilityOutlined fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* ======================================================
          Bottom Content
      ====================================================== */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "repeat(2, 1fr)",
          },
          gap: 2,
        }}
      >
        {/* ====================================================
            Recent Activities
        ==================================================== */}

        <Card
          elevation={0}
          sx={{
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 3,
          }}
        >
          <CardContent sx={{ p: 2.5 }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
              آخرین فعالیت‌ها
            </Typography>

            <Stack spacing={0}>
              {recentActivities.map((activity, index) => (
                <React.Fragment key={activity.id}>
                  <Stack direction="row" spacing={1.5} sx={{ py: 1.5 }}>
                    <Box
                      sx={{
                        width: 38,
                        height: 38,
                        flexShrink: 0,
                        borderRadius: 2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: "action.hover",
                      }}
                    >
                      {activity.type === "ai" ? (
                        <SmartToyOutlined fontSize="small" />
                      ) : activity.type === "comment" ? (
                        <CommentOutlined fontSize="small" />
                      ) : activity.type === "message" ? (
                        <ChatBubbleOutlineOutlined fontSize="small" />
                      ) : (
                        <BoltOutlined fontSize="small" />
                      )}
                    </Box>

                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography
                        variant="body2"
                        fontWeight={600}
                        sx={{ mb: 0.25 }}
                      >
                        {activity.title}
                      </Typography>

                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{
                          display: "block",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {activity.description}
                      </Typography>

                      <Typography variant="caption" color="text.secondary">
                        {activity.time}
                      </Typography>
                    </Box>

                    <Chip
                      label={activity.status}
                      size="small"
                      color="success"
                      variant="outlined"
                    />
                  </Stack>

                  {index < recentActivities.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </Stack>
          </CardContent>
        </Card>

        {/* ====================================================
            Active Automations
        ==================================================== */}

        <Card
          elevation={0}
          sx={{
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 3,
          }}
        >
          <CardContent sx={{ p: 2.5 }}>
            <Stack
              direction="row"
              sx={{
                mb: 2,
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  اتوماسیون‌های فعال
                </Typography>

                <Typography variant="caption" color="text.secondary">
                  قوانین در حال اجرا
                </Typography>
              </Box>

              <Chip
                label={`${activeAutomations.length} فعال`}
                color="success"
                size="small"
              />
            </Stack>

            <Stack spacing={1.5}>
              {activeAutomations.map((automation) => (
                <Box
                  key={automation.id}
                  sx={{
                    p: 1.75,
                    borderRadius: 2,
                    backgroundColor: "action.hover",
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={2}
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        variant="body2"
                        fontWeight={700}
                        sx={{ mb: 0.5 }}
                      >
                        {automation.title}
                      </Typography>

                      <Typography variant="caption" color="text.secondary">
                        {automation.trigger}
                      </Typography>
                    </Box>

                    <Typography
                      variant="body2"
                      fontWeight={700}
                      sx={{ whiteSpace: "nowrap" }}
                    >
                      {automation.executions.toLocaleString("fa-IR")}
                    </Typography>
                  </Stack>
                </Box>
              ))}
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default Dashboard;

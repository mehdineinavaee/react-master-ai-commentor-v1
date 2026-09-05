import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  Button,
  Stack,
  Chip,
  Divider,
  LinearProgress,
  Switch,
  Paper,
  IconButton,
  useMediaQuery,
} from "@mui/material";

import {
  CheckRounded,
  AutoAwesomeRounded,
  TrendingUpRounded,
  MessageRounded,
  Instagram,
  CloseRounded,
} from "@mui/icons-material";

const plans = [
  {
    id: "starter",
    name: "Starter",
    description: "برای شروع اتوماسیون",
    price: 399000,
    messages: "1,000",
    pages: "1",
    color: "default",
    features: [
      "۱,۰۰۰ دایرکت در ماه",
      "پاسخ خودکار به کامنت",
      "کلمات کلیدی",
      "۱ پیج اینستاگرام",
      "گزارش عملکرد",
    ],
  },

  {
    id: "growth",
    name: "Growth",
    description: "مناسب برای کسب‌وکارهای در حال رشد",
    price: 899000,
    messages: "5,000",
    pages: "3",
    popular: true,
    features: [
      "۵,۰۰۰ دایرکت در ماه",
      "پاسخ هوشمند با AI",
      "پاسخ به کامنت‌ها",
      "Follow-up خودکار",
      "۳ پیج اینستاگرام",
      "سناریوهای فروش",
      "گزارش کمپین",
      "پشتیبانی اولویت‌دار",
    ],
  },

  {
    id: "business",
    name: "Business",
    description: "برای برندها و فروشگاه‌های حرفه‌ای",
    price: 1990000,
    messages: "20,000",
    pages: "10",
    features: [
      "۲۰,۰۰۰ دایرکت در ماه",
      "AI پیشرفته",
      "سناریوی فروش هوشمند",
      "Follow-up چندمرحله‌ای",
      "۱۰ پیج اینستاگرام",
      "تقسیم‌بندی مشتریان",
      "Analytics پیشرفته",
      "API",
      "پشتیبانی اختصاصی",
    ],
  },

  {
    id: "enterprise",
    name: "Enterprise",
    description: "برای سازمان‌ها و آژانس‌ها",
    price: null,
    messages: "اختصاصی",
    pages: "اختصاصی",
    features: [
      "ظرفیت اختصاصی",
      "تعداد پیج اختصاصی",
      "AI اختصاصی",
      "سناریوهای سفارشی",
      "API و Webhook",
      "اتصال به CRM",
      "مدیریت تیم",
      "SLA اختصاصی",
      "Account Manager",
    ],
  },
];

const formatPrice = (value) => {
  return new Intl.NumberFormat("fa-IR").format(value);
};

const Home = () => {
  const [yearly, setYearly] = useState(false);

  const mobile = useMediaQuery("(max-width:600px)");

  const currentPlan = "growth";

  return (
    <Box
      dir="rtl"
      sx={{
        minHeight: "100vh",
        py: {
          xs: 2,
          sm: 3,
          md: 5,
        },
      }}
    >
      {/* HEADER */}
      <Box
        sx={{
          mb: {
            xs: 2,
            md: 4,
          },
        }}
      >
        <Typography
          sx={{
            fontSize: {
              xs: 21,
              sm: 25,
              md: 30,
            },
            fontWeight: 900,
            color: "#171923",
          }}
        >
          اشتراک و پلن‌ها
        </Typography>

        <Typography
          sx={{
            mt: 0.7,
            fontSize: {
              xs: 13,
              sm: 14,
            },
            color: "#718096",
          }}
        >
          پلن مناسب کسب‌وکار خود را انتخاب کنید
        </Typography>
      </Box>

      {/* CURRENT PLAN */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: {
            xs: 2,
            md: 3,
          },
          border: "1px solid #e6e8ef",
          background: "#fff",
          p: {
            xs: 2,
            sm: 2.5,
            md: 3,
          },
          mb: {
            xs: 3,
            md: 4,
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: {
              xs: "column",
              md: "row",
            },
            gap: 3,
            alignItems: {
              xs: "stretch",
              md: "center",
            },
          }}
        >
          {/* Plan info */}
          <Box sx={{ flex: 1 }}>
            <Stack
              direction="row"
              spacing={1}
              sx={{
                mb: 1,
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: 16,
                  fontWeight: 800,
                }}
              >
                پلن فعلی شما
              </Typography>

              <Chip
                label="Growth"
                size="small"
                color="primary"
                sx={{
                  fontWeight: 700,
                  height: 25,
                }}
              />
            </Stack>

            <Typography
              sx={{
                color: "#718096",
                fontSize: 13,
                mb: 2,
              }}
            >
              اشتراک شما تا ۳۰ روز دیگر فعال است.
            </Typography>

            <LinearProgress
              variant="determinate"
              value={64.8}
              sx={{
                height: 7,
                borderRadius: 10,
                backgroundColor: "#edf0f5",
                "& .MuiLinearProgress-bar": {
                  borderRadius: 10,
                },
              }}
            />

            <Stack
              direction="row"
              sx={{
                mt: 1,
                justifyContent: "space-between",
              }}
            >
              <Typography
                sx={{
                  fontSize: 12,
                  color: "#718096",
                }}
              >
                مصرف دایرکت
              </Typography>

              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                3,240 / 5,000
              </Typography>
            </Stack>
          </Box>

          {/* Usage stats */}
          <Box
            sx={{
              display: "flex",
              gap: {
                xs: 1,
                sm: 2,
              },
            }}
          >
            <UsageBox icon={<MessageRounded />} title="دایرکت" value="5,000" />

            <UsageBox icon={<Instagram />} title="پیج" value="3" />
          </Box>
        </Box>
      </Paper>

      {/* BILLING */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: {
            xs: "flex-start",
            sm: "center",
          },
          flexDirection: {
            xs: "column",
            sm: "row",
          },
          gap: 2,
          mb: 2.5,
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: {
                xs: 17,
                md: 20,
              },
              fontWeight: 800,
            }}
          >
            انتخاب پلن
          </Typography>

          <Typography
            sx={{
              fontSize: 12,
              color: "#718096",
              mt: 0.5,
            }}
          >
            هر زمان که بخواهید می‌توانید پلن خود را تغییر دهید.
          </Typography>
        </Box>

        <Paper
          elevation={0}
          sx={{
            p: 0.5,
            borderRadius: 2,
            border: "1px solid #e2e5ec",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Typography
            sx={{
              px: 1,
              fontSize: 12,
              fontWeight: !yearly ? 700 : 400,
            }}
          >
            ماهانه
          </Typography>

          <Switch
            size="small"
            checked={yearly}
            onChange={(e) => setYearly(e.target.checked)}
          />

          <Typography
            sx={{
              fontSize: 12,
              fontWeight: yearly ? 700 : 400,
              pr: 1,
            }}
          >
            سالانه
          </Typography>

          <Chip
            label="۲ ماه رایگان"
            size="small"
            color="success"
            sx={{
              height: 24,
              fontSize: 10,
              fontWeight: 800,
              ml: 0.5,
            }}
          />
        </Paper>
      </Box>

      {/* PRICING CARDS */}
      <Box
        sx={{
          display: "grid",

          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(4, minmax(0, 1fr))",
          },

          gap: {
            xs: 1.5,
            sm: 2,
            lg: 2.5,
          },

          alignItems: "stretch",
        }}
      >
        {plans.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            yearly={yearly}
            current={currentPlan === plan.id}
          />
        ))}
      </Box>

      {/* COMPARISON */}
      <Box sx={{ mt: { xs: 4, md: 6 } }}>
        <Typography
          sx={{
            fontSize: {
              xs: 17,
              md: 20,
            },
            fontWeight: 800,
            mb: 2,
          }}
        >
          مقایسه امکانات
        </Typography>

        <Paper
          elevation={0}
          sx={{
            overflowX: "auto",
            border: "1px solid #e6e8ef",
            borderRadius: 3,
            background: "#fff",
          }}
        >
          <Box
            sx={{
              minWidth: 700,
            }}
          >
            <ComparisonRow
              title="دایرکت خودکار"
              values={["۱,۰۰۰", "۵,۰۰۰", "۲۰,۰۰۰", "اختصاصی"]}
              header
            />

            <ComparisonRow
              title="تعداد پیج"
              values={["۱", "۳", "۱۰", "اختصاصی"]}
            />

            <ComparisonRow
              title="پاسخ هوشمند AI"
              values={[false, true, true, true]}
            />

            <ComparisonRow
              title="Follow-up"
              values={[false, true, true, true]}
            />

            <ComparisonRow
              title="سناریوی فروش"
              values={[false, true, true, true]}
            />

            <ComparisonRow title="API" values={[false, false, true, true]} />
          </Box>
        </Paper>
      </Box>
    </Box>
  );
};

/* -------------------------------- */
/* PLAN CARD */
/* -------------------------------- */

function PlanCard({ plan, yearly, current }) {
  const price = yearly ? (plan.price ? plan.price * 10 : null) : plan.price;

  return (
    <Card
      elevation={0}
      sx={{
        position: "relative",
        height: "100%",
        borderRadius: {
          xs: 2.5,
          md: 3,
        },

        border: plan.popular ? "2px solid" : "1px solid",

        borderColor: plan.popular ? "primary.main" : "#e5e7ed",

        backgroundColor: "#fff",

        transition: "all .2s ease",

        "&:hover": {
          transform: {
            xs: "none",
            md: "translateY(-4px)",
          },
          boxShadow: {
            md: "0 12px 35px rgba(0,0,0,.08)",
          },
        },
      }}
    >
      {/* Popular */}
      {plan.popular && (
        <Box
          sx={{
            position: "absolute",
            top: -1,
            left: 18,
            right: 18,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Chip
            icon={<AutoAwesomeRounded sx={{ fontSize: 15 }} />}
            label="پیشنهاد ما"
            color="primary"
            size="small"
            sx={{
              fontSize: 11,
              fontWeight: 800,
              borderRadius: "0 0 8px 8px",
            }}
          />
        </Box>
      )}

      <Box
        sx={{
          p: {
            xs: 2,
            sm: 2.5,
            md: 3,
          },
        }}
      >
        {/* Title */}
        <Typography
          sx={{
            fontSize: 20,
            fontWeight: 900,
            mt: plan.popular ? 1.5 : 0,
          }}
        >
          {plan.name}
        </Typography>

        <Typography
          sx={{
            fontSize: 12,
            color: "#718096",
            mt: 0.5,
            minHeight: 38,
            lineHeight: 1.8,
          }}
        >
          {plan.description}
        </Typography>

        <Divider sx={{ my: 2 }} />

        {/* Price */}
        {price ? (
          <Box sx={{ mb: 2.5 }}>
            <Stack
              direction="row"
              spacing={0.7}
              sx={{ alignItems: "baseline" }}
            >
              <Typography
                sx={{
                  fontSize: {
                    xs: 25,
                    md: 28,
                  },
                  fontWeight: 900,
                }}
              >
                {formatPrice(price)}
              </Typography>

              <Typography
                sx={{
                  fontSize: 11,
                  color: "#718096",
                }}
              >
                تومان
              </Typography>
            </Stack>

            <Typography
              sx={{
                fontSize: 11,
                color: "#9aa1ad",
              }}
            >
              {yearly ? "برای یک سال" : "برای یک ماه"}
            </Typography>
          </Box>
        ) : (
          <Box sx={{ mb: 2.5 }}>
            <Typography
              sx={{
                fontSize: 24,
                fontWeight: 900,
                py: 0.8,
              }}
            >
              اختصاصی
            </Typography>

            <Typography
              sx={{
                fontSize: 11,
                color: "#9aa1ad",
              }}
            >
              متناسب با نیاز شما
            </Typography>
          </Box>
        )}

        {/* Stats */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 1,
            mb: 2.5,
          }}
        >
          <Stat
            icon={<MessageRounded />}
            title="دایرکت"
            value={plan.messages}
          />

          <Stat icon={<Instagram />} title="پیج" value={plan.pages} />
        </Box>

        {/* Button */}
        <Button
          fullWidth
          variant={
            plan.popular ? "contained" : current ? "outlined" : "outlined"
          }
          disabled={current}
          sx={{
            height: 44,
            borderRadius: 2,
            fontWeight: 800,
            fontSize: 13,
            mb: 2.5,
          }}
        >
          {current
            ? "پلن فعلی شما"
            : plan.id === "enterprise"
              ? "درخواست مشاوره"
              : "انتخاب پلن"}
        </Button>

        <Typography
          sx={{
            fontSize: 12,
            fontWeight: 800,
            mb: 1.5,
          }}
        >
          امکانات:
        </Typography>

        <Stack spacing={1.15}>
          {plan.features.map((feature, index) => (
            <Stack
              key={index}
              direction="row"
              spacing={1}
              sx={{
                alignItems: "flex-start",
              }}
            >
              <CheckRounded
                sx={{
                  fontSize: 17,
                  color: "success.main",
                  mt: "2px",
                  flexShrink: 0,
                }}
              />

              <Typography
                sx={{
                  fontSize: 12,
                  color: "#4a5568",
                  lineHeight: 1.7,
                }}
              >
                {feature}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Box>
    </Card>
  );
}

/* -------------------------------- */
/* USAGE BOX */
/* -------------------------------- */

function UsageBox({ icon, title, value }) {
  return (
    <Box
      sx={{
        minWidth: {
          xs: 85,
          sm: 110,
        },
        px: 1.5,
        py: 1.2,
        borderRadius: 2,
        backgroundColor: "#f7f8fc",
        textAlign: "center",
      }}
    >
      <Box
        sx={{
          color: "primary.main",
          display: "flex",
          justifyContent: "center",
          mb: 0.3,
          "& svg": {
            fontSize: 19,
          },
        }}
      >
        {icon}
      </Box>

      <Typography
        sx={{
          fontSize: 15,
          fontWeight: 900,
        }}
      >
        {value}
      </Typography>

      <Typography
        sx={{
          fontSize: 10,
          color: "#718096",
        }}
      >
        {title}
      </Typography>
    </Box>
  );
}

/* -------------------------------- */
/* STAT */
/* -------------------------------- */

function Stat({ icon, title, value }) {
  return (
    <Box
      sx={{
        backgroundColor: "#f7f8fc",
        borderRadius: 1.5,
        p: 1,
      }}
    >
      <Stack direction="row" spacing={0.7} sx={{ alignItems: "center" }}>
        <Box
          sx={{
            color: "primary.main",
            display: "flex",
            "& svg": {
              fontSize: 16,
            },
          }}
        >
          {icon}
        </Box>

        <Typography
          sx={{
            fontSize: 10,
            color: "#718096",
          }}
        >
          {title}
        </Typography>
      </Stack>

      <Typography
        sx={{
          fontSize: 13,
          fontWeight: 800,
          mt: 0.3,
        }}
      >
        {value}
      </Typography>
    </Box>
  );
}

/* -------------------------------- */
/* COMPARISON ROW */
/* -------------------------------- */

function ComparisonRow({ title, values, header = false }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "2fr repeat(4, 1fr)",
        alignItems: "center",
        minHeight: 55,
        px: 2,
        borderBottom: "1px solid #edf0f4",
        backgroundColor: header ? "#fafbfc" : "#fff",
      }}
    >
      <Typography
        sx={{
          fontSize: 12,
          fontWeight: header ? 800 : 600,
        }}
      >
        {title}
      </Typography>

      {values.map((value, index) => (
        <Box
          key={index}
          sx={{
            textAlign: "center",
          }}
        >
          {typeof value === "boolean" ? (
            value ? (
              <CheckRounded
                sx={{
                  color: "success.main",
                  fontSize: 19,
                }}
              />
            ) : (
              <Typography color="text.disabled">—</Typography>
            )
          ) : (
            <Typography
              sx={{
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              {value}
            </Typography>
          )}
        </Box>
      ))}
    </Box>
  );
}

export default Home;

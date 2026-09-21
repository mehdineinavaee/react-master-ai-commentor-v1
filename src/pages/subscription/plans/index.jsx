import { useState } from "react";

import {
  Box,
  Button,
  Card,
  Chip,
  Divider,
  LinearProgress,
  Paper,
  Stack,
  Switch,
  Typography,
} from "@mui/material";

import {
  AutoAwesomeRounded,
  CheckRounded,
  EventAvailableRounded,
  Instagram,
  MessageRounded,
} from "@mui/icons-material";

const plans = [
  {
    id: "starter",
    name: "Starter",
    description: "برای شروع اتوماسیون",
    price: 399000,
    messages: "1,000",
    pages: "1",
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

const formatPrice = (value) => new Intl.NumberFormat("fa-IR").format(value);

const SubscriptionPlans = () => {
  const [yearly, setYearly] = useState(false);

  const currentPlan = "growth";

  return (
    <Box>
      {/* HEADER */}
      <Box sx={{ mb: { xs: 2.5, md: 4 } }}>
        <Typography
          variant="h4"
          fontWeight={900}
          sx={{
            fontSize: {
              xs: "1.35rem",
              sm: "1.6rem",
              md: "1.9rem",
            },
          }}
        >
          اشتراک و پلن‌ها
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
          پلن مناسب کسب‌وکار خود را انتخاب کنید
        </Typography>
      </Box>

      {/* CURRENT PLAN */}
      <Paper
        elevation={0}
        sx={{
          mb: { xs: 3, md: 4 },
          p: { xs: 2, sm: 2.5, md: 3 },
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "none",
          overflow: "hidden",
        }}
      >
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 2.5, md: 3 }}
          sx={{
            alignItems: { xs: "stretch", md: "center" },
          }}
        >
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Stack
              direction="row"
              spacing={1}
              sx={{
                mb: 1,
                alignItems: "center",
              }}
            >
              <Typography fontWeight={800}>پلن فعلی شما</Typography>

              <Chip
                label="Growth"
                size="small"
                color="primary"
                sx={{
                  height: 25,
                  borderRadius: 1.5,
                  fontWeight: 700,
                }}
              />
            </Stack>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              اشتراک شما تا ۳۰ روز دیگر فعال است.
            </Typography>

            <LinearProgress
              variant="determinate"
              value={64.8}
              sx={{
                height: 7,
                borderRadius: 10,
                bgcolor: "action.hover",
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
              <Typography variant="caption" color="text.secondary">
                مصرف دایرکت
              </Typography>

              <Typography variant="caption" fontWeight={700}>
                3,240 / 5,000
              </Typography>
            </Stack>
          </Box>

          <Stack direction="row" spacing={{ xs: 1, sm: 2 }}>
            <UsageBox icon={<MessageRounded />} title="دایرکت" value="5,000" />

            <UsageBox icon={<Instagram />} title="پیج" value="3" />
          </Stack>
        </Stack>
      </Paper>

      {/* BILLING */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          mb: 2.5,
          alignItems: { xs: "stretch", sm: "center" },
          justifyContent: "space-between",
        }}
      >
        <Box>
          <Typography variant="h6" fontWeight={800}>
            انتخاب پلن
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            هر زمان که بخواهید می‌توانید پلن خود را تغییر دهید.
          </Typography>
        </Box>

        <Paper
          elevation={0}
          sx={{
            p: 0.5,
            borderRadius: 2.5,
            border: "1px solid",
            borderColor: "divider",
            boxShadow: "none",
            display: "flex",
            alignItems: "center",
            width: { xs: "100%", sm: "auto" },
            justifyContent: { xs: "space-between", sm: "initial" },
          }}
        >
          <Typography
            variant="caption"
            fontWeight={!yearly ? 700 : 400}
            sx={{ px: 1 }}
          >
            ماهانه
          </Typography>

          <Switch
            size="small"
            checked={yearly}
            onChange={(event) => setYearly(event.target.checked)}
          />

          <Typography
            variant="caption"
            fontWeight={yearly ? 700 : 400}
            sx={{ pr: 1 }}
          >
            سالانه
          </Typography>

          <Chip
            label="۲ ماه رایگان"
            size="small"
            color="success"
            sx={{
              height: 24,
              borderRadius: 1.5,
              fontSize: 10,
              fontWeight: 800,
              ml: 0.5,
            }}
          />
        </Paper>
      </Stack>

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
        <Typography variant="h6" fontWeight={800} sx={{ mb: 2 }}>
          مقایسه امکانات
        </Typography>

        <Paper
          elevation={0}
          sx={{
            overflowX: "auto",
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 3,
            boxShadow: "none",
          }}
        >
          <Box sx={{ minWidth: 700 }}>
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
    <Box
      sx={{
        position: "relative",
        height: "100%",

        "&:hover .plan-card": {
          transform: {
            xs: "none",
            md: "translateY(-4px)",
          },
          boxShadow: {
            xs: "none",
            md: "0 12px 35px rgba(0,0,0,.08)",
          },
        },

        "&:hover .popular-badge": {
          transform: {
            xs: "translateX(-50%)",
            md: "translateX(-50%) translateY(-6px)",
          },
        },
      }}
    >
      {plan.popular && (
        <Chip
          className="popular-badge"
          icon={<AutoAwesomeRounded sx={{ fontSize: 15 }} />}
          label="پیشنهاد ما"
          color="primary"
          size="small"
          sx={{
            position: "absolute",
            top: -30,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 10,
            height: 30,
            px: 1,
            fontSize: 11,
            fontWeight: 800,
            borderRadius: "9px 9px 0 0",
            transition: "transform .2s ease",
            "& .MuiChip-icon": {
              marginLeft: "4px",
              marginRight: "-2px",
            },
          }}
        />
      )}

      <Card
        className="plan-card"
        elevation={0}
        sx={{
          position: "relative",
          height: "100%",
          borderRadius: 3,
          border: plan.popular ? "2px solid" : "1px solid",
          borderColor: plan.popular ? "primary.main" : "divider",
          boxShadow: "none",
          overflow: "visible",
          transition: "transform .2s ease, box-shadow .2s ease",
        }}
      >
        <Box
          sx={{
            p: {
              xs: 2,
              sm: 2.5,
              md: 3,
            },
          }}
        >
          <Typography variant="h6" fontWeight={900}>
            {plan.name}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              mt: 0.5,
              minHeight: 38,
              lineHeight: 1.8,
            }}
          >
            {plan.description}
          </Typography>

          <Divider sx={{ my: 2 }} />

          {/* PRICE */}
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

                <Typography variant="caption" color="text.secondary">
                  تومان
                </Typography>
              </Stack>

              <Typography variant="caption" color="text.disabled">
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

              <Typography variant="caption" color="text.disabled">
                متناسب با نیاز شما
              </Typography>
            </Box>
          )}

          {/* STATS */}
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

          {/* BUTTON */}
          <Button
            fullWidth
            variant={plan.popular ? "contained" : "outlined"}
            disabled={current}
            size="large"
            sx={{
              minHeight: 44,
              mb: 2.5,
              borderRadius: 2.5,
              fontWeight: 700,
              boxShadow: "none",
              "&:hover": {
                boxShadow: "none",
              },
            }}
          >
            {current
              ? "پلن فعلی شما"
              : plan.id === "enterprise"
                ? "درخواست مشاوره"
                : "انتخاب پلن"}
          </Button>

          {/* FEATURES */}
          <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 1.5 }}>
            امکانات:
          </Typography>

          <Stack spacing={1.15}>
            {plan.features.map((feature) => (
              <Stack
                key={feature}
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
                  variant="body2"
                  sx={{
                    fontSize: 12,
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
    </Box>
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
        bgcolor: "action.hover",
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
        variant="caption"
        color="text.secondary"
        sx={{ fontSize: 10 }}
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
        bgcolor: "action.hover",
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
          variant="caption"
          color="text.secondary"
          sx={{ fontSize: 10 }}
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
        borderBottom: "1px solid",
        borderColor: "divider",
        bgcolor: header ? "action.hover" : "background.paper",
        "&:last-child": {
          borderBottom: 0,
        },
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
        <Box key={index} sx={{ textAlign: "center" }}>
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

export default SubscriptionPlans;

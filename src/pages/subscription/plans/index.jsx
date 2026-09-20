import { useState } from "react";
import {
  Box,
  Typography,
  Card,
  Button,
  Stack,
  Chip,
  Divider,
  LinearProgress,
  Switch,
  Paper,
  useMediaQuery,
} from "@mui/material";

import {
  CheckRounded,
  AutoAwesomeRounded,
  MessageRounded,
  Instagram,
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

const SubscriptionPlans = () => {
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
            color: "text.primary",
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
            color: "text.secondary",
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
          border: "1px solid",
          borderColor: "divider",
          backgroundColor: "background.paper",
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
                color: "text.secondary",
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
                backgroundColor: "action.hover",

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
                  color: "text.secondary",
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
              color: "text.secondary",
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
            border: "1px solid",
            borderColor: "divider",
            display: "flex",
            alignItems: "center",
            backgroundColor: "background.paper",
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
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 3,
            backgroundColor: "background.paper",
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
    <Box
      sx={{
        position: "relative",
        height: "100%",

        // ==========================================
        // HOVER روی Wrapper
        // باعث می‌شود Card و Badge با هم حرکت کنند
        // ==========================================

        "&:hover .plan-card": {
          transform: {
            xs: "none",
            md: "translateY(-4px)",
          },

          boxShadow: {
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
      {/* ==========================================
          POPULAR BADGE
          خارج از Card
          ========================================== */}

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

            boxShadow: "0 4px 12px rgba(0,0,0,.12)",

            // انیمیشن Badge
            transition: "transform .2s ease",

            "& .MuiChip-icon": {
              marginLeft: "4px",
              marginRight: "-2px",
            },
          }}
        />
      )}

      {/* ==========================================
          CARD
          ========================================== */}

      <Card
        className="plan-card"
        elevation={0}
        sx={{
          position: "relative",
          height: "100%",

          borderRadius: {
            xs: 2.5,
            md: 3,
          },

          border: plan.popular ? "2px solid" : "1px solid",

          borderColor: plan.popular ? "primary.main" : "divider",

          backgroundColor: "background.paper",

          // انیمیشن Card
          transition: "transform .2s ease, box-shadow .2s ease",

          overflow: "visible",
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
          {/* TITLE */}

          <Typography
            sx={{
              fontSize: 20,
              fontWeight: 900,
              mt: 0,
            }}
          >
            {plan.name}
          </Typography>

          <Typography
            sx={{
              fontSize: 12,
              color: "text.secondary",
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
                sx={{
                  alignItems: "baseline",
                }}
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
                    color: "text.secondary",
                  }}
                >
                  تومان
                </Typography>
              </Stack>

              <Typography
                sx={{
                  fontSize: 11,
                  color: "text.disabled",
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
                  color: "text.disabled",
                }}
              >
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

          {/* FEATURES */}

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
                    color: "text.primary",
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

        // بدون تغییر رنگ تم
        backgroundColor: "action.hover",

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
          color: "text.secondary",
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
        backgroundColor: "action.hover",
        borderRadius: 1.5,
        p: 1,
      }}
    >
      <Stack
        direction="row"
        spacing={0.7}
        sx={{
          alignItems: "center",
        }}
      >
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
            color: "text.secondary",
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

        borderBottom: "1px solid",
        borderColor: "divider",

        backgroundColor: header ? "action.hover" : "background.paper",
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

export default SubscriptionPlans;

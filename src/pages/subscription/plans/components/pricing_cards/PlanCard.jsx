import Stat from "./Stat";
import {
  Box,
  Button,
  Card,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import { AutoAwesomeRounded, CheckRounded, Instagram, MessageRounded } from "@mui/icons-material";

function PlanCard({ plan, yearly, current }) {
  const price = yearly ? (plan.price ? plan.price * 10 : null) : plan.price;
  const formatPrice = (value) => new Intl.NumberFormat("fa-IR").format(value);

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

export default PlanCard;

import { Box, Button, Chip, Divider, Stack, Typography } from "@mui/material";

import {
  CreditCardRounded,
  DownloadRounded,
  ReceiptLongRounded,
} from "@mui/icons-material";

const TransactionItem = ({ item, type, divider }) => {
  const isInvoice = type === "invoice";

  const Icon = isInvoice ? ReceiptLongRounded : CreditCardRounded;

  return (
    <Box>
      <Box
        sx={{
          px: { xs: 2, sm: 2.5, md: 3 },
          py: 2.5,
          transition: "background-color 0.2s ease",
          "&:hover": {
            bgcolor: "action.hover",
          },
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{
            alignItems: {
              xs: "stretch",
              sm: "center",
            },
          }}
        >
          <Box
            sx={{
              width: 44,
              height: 44,
              flexShrink: 0,
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "action.hover",
              color: "primary.main",
            }}
          >
            <Icon fontSize="small" />
          </Box>

          <Box
            sx={{
              flex: 1,
              minWidth: 0,
            }}
          >
            <Typography variant="subtitle1" fontWeight={700}>
              {item.id}
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {isInvoice ? item.date : `${item.date} • ${item.method}`}
            </Typography>
          </Box>

          <Stack
            direction={{
              xs: "column",
              sm: "row",
            }}
            spacing={1.5}
            sx={{
              alignItems: {
                xs: "stretch",
                sm: "center",
              },
              justifyContent: "space-between",
            }}
          >
            <Typography
              fontWeight={700}
              sx={{
                whiteSpace: "nowrap",
              }}
            >
              {item.amount}
            </Typography>

            {isInvoice ? (
              <Button
                variant="outlined"
                size="small"
                startIcon={<DownloadRounded />}
                sx={{
                  borderRadius: 2,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                }}
              >
                دریافت
              </Button>
            ) : (
              <Chip
                label={item.status}
                color="success"
                size="small"
                sx={{
                  borderRadius: 1.5,
                  fontWeight: 600,
                }}
              />
            )}
          </Stack>
        </Stack>
      </Box>

      {divider && <Divider />}
    </Box>
  );
};

export default TransactionItem;

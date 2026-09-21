import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
  Divider,
} from "@mui/material";

import { Instagram, ArrowBackRounded, LinkRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const AddAccount = () => {
  return (
    <Box>
      <PageHeader
        title="افزودن اکانت اینستاگرام"
        description="اکانت اینستاگرام خود را به سیستم متصل کنید"
        icon={Instagram}
      />

      <Card
        sx={{
          maxWidth: 720,
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "none",
          overflow: "hidden",
        }}
      >
        <CardContent
          sx={{
            p: { xs: 2.5, sm: 3, md: 4 },
          }}
        >
          <Stack spacing={3}>
            {/* Form Header */}
            <Box>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  mb: 1,
                }}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background:
                      "linear-gradient(135deg, #833AB4, #E1306C, #F77737)",
                    color: "white",
                  }}
                >
                  <LinkRounded fontSize="small" />
                </Box>

                <Typography variant="subtitle1" fontWeight={700}>
                  اطلاعات اکانت
                </Typography>
              </Box>

              <Typography variant="body2" color="text.secondary">
                اطلاعات اکانت اینستاگرام را وارد کنید.
              </Typography>
            </Box>

            <Divider />

            {/* Username */}
            <TextField
              label="نام کاربری اینستاگرام"
              placeholder="@username"
              fullWidth
              required
              slotProps={{
                htmlInput: {
                  dir: "ltr",
                },
              }}
            />

            {/* Description */}
            <TextField
              label="توضیحات"
              placeholder="توضیح کوتاهی درباره این اکانت..."
              multiline
              minRows={4}
              fullWidth
            />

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
                startIcon={<LinkRounded />}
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
                اتصال اکانت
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
                انصراف
              </Button>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AddAccount;

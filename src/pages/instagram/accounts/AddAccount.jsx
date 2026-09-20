import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { Instagram, ArrowBackRounded } from "@mui/icons-material";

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
          borderRadius: 4,
          border: 1,
          borderColor: "divider",
        }}
      >
        <CardContent sx={{ p: { xs: 2, md: 4 } }}>
          <Stack spacing={3}>
            <TextField
              label="نام کاربری اینستاگرام"
              placeholder="@username"
              fullWidth
            />

            <TextField label="توضیحات" multiline minRows={3} fullWidth />

            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-start",
                gap: 1.5,
              }}
            >
              <Button variant="contained" size="large">
                اتصال اکانت
              </Button>

              <Button
                variant="outlined"
                size="large"
                startIcon={<ArrowBackRounded />}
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

import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Typography,
  Chip,
} from "@mui/material";

import {
  AutoAwesomeRounded,
  AddRounded,
  ChatRounded,
  AlternateEmailRounded,
  MessageRounded,
  KeyRounded,
  RuleRounded,
} from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";

const automations = [
  {
    title: "پاسخ خودکار کامنت",
    type: "کامنت",
    active: true,
    icon: ChatRounded,
  },
  {
    title: "پاسخ خودکار دایرکت",
    type: "دایرکت",
    active: true,
    icon: MessageRounded,
  },
  {
    title: "پاسخ به منشن",
    type: "منشن",
    active: false,
    icon: AlternateEmailRounded,
  },
  {
    title: "پاسخ بر اساس کلمه کلیدی",
    type: "Keyword",
    active: true,
    icon: KeyRounded,
  },
];

const Automations = () => {
  return (
    <Box>
      <PageHeader
        title="اتوماسیون‌ها"
        description="مدیریت و اجرای خودکار فعالیت‌های اینستاگرام"
        icon={AutoAwesomeRounded}
        action={
          <Button variant="contained" startIcon={<AddRounded />}>
            ایجاد اتوماسیون
          </Button>
        }
      />

      <Grid container spacing={2.5}>
        {automations.map((item) => {
          const Icon = item.icon;

          return (
            <Grid xs={12} md={6} lg={4} key={item.title}>
              <Card
                sx={{
                  borderRadius: 4,
                  border: 1,
                  borderColor: "divider",
                  transition: "all .2s",
                  "&:hover": {
                    transform: "translateY(-3px)",
                    boxShadow: 4,
                  },
                }}
              >
                <CardContent>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      mb: 3,
                    }}
                  >
                    <Box
                      sx={{
                        width: 46,
                        height: 46,
                        borderRadius: 3,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: "primary.main",
                        color: "primary.contrastText",
                      }}
                    >
                      <Icon />
                    </Box>

                    <Chip
                      label={item.active ? "فعال" : "غیرفعال"}
                      color={item.active ? "success" : "default"}
                      size="small"
                    />
                  </Box>

                  <Typography variant="h6" fontWeight={700}>
                    {item.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1 }}
                  >
                    نوع: {item.type}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default Automations;

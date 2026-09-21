import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Typography,
  Chip,
  IconButton,
  Divider,
} from "@mui/material";

import {
  AutoAwesomeRounded,
  AddRounded,
  ChatRounded,
  AlternateEmailRounded,
  MessageRounded,
  KeyRounded,
  MoreVertRounded,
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
    type: "کلمه کلیدی",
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
          <Button
            variant="contained"
            startIcon={<AddRounded />}
            sx={{
              borderRadius: 2.5,
              px: 2,
              py: 1,
              fontWeight: 600,
              boxShadow: "none",
              "&:hover": {
                boxShadow: "none",
              },
            }}
          >
            ایجاد اتوماسیون
          </Button>
        }
      />

      <Grid container spacing={2.5}>
        {automations.map((item) => {
          const Icon = item.icon;

          return (
            <Grid key={item.title} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Card
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  border: "1px solid",
                  borderColor: "divider",
                  boxShadow: "none",
                  overflow: "hidden",
                  transition: "all 0.2s ease",

                  "&:hover": {
                    borderColor: "primary.main",
                    boxShadow: 3,
                    transform: "translateY(-2px)",
                  },
                }}
              >
                <CardContent
                  sx={{
                    p: 2.5,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  {/* Header */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 2,
                    }}
                  >
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        flexShrink: 0,
                        borderRadius: 2.5,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: "primary.main",
                        color: "primary.contrastText",
                      }}
                    >
                      <Icon sx={{ fontSize: 25 }} />
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                      }}
                    >
                      <Chip
                        label={item.active ? "فعال" : "غیرفعال"}
                        color={item.active ? "success" : "default"}
                        variant={item.active ? "filled" : "outlined"}
                        size="small"
                        sx={{
                          fontWeight: 600,
                          borderRadius: 1.5,
                        }}
                      />

                      <IconButton
                        size="small"
                        sx={{
                          color: "text.secondary",
                        }}
                      >
                        <MoreVertRounded />
                      </IconButton>
                    </Box>
                  </Box>

                  {/* Content */}
                  <Box sx={{ mt: 2.5, flex: 1 }}>
                    <Typography variant="subtitle1" fontWeight={700}>
                      {item.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 0.75 }}
                    >
                      نوع اتوماسیون: {item.type}
                    </Typography>
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  {/* Footer */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography variant="caption" color="text.secondary">
                      وضعیت اجرا
                    </Typography>

                    <Typography
                      variant="body2"
                      fontWeight={600}
                      color={item.active ? "success.main" : "text.secondary"}
                    >
                      {item.active
                        ? "اتوماسیون فعال است"
                        : "اتوماسیون غیرفعال است"}
                    </Typography>
                  </Box>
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

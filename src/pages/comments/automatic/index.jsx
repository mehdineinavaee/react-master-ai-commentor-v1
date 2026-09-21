import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  IconButton,
  Stack,
  Switch,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  AddRounded,
  ChatRounded,
  DeleteOutlineRounded,
  EditRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const rules = [
  {
    title: "پاسخ به سوالات قیمت",
    description: "وقتی کاربر درباره قیمت سوال کند.",
    active: true,
  },
  {
    title: "پاسخ به تشکر",
    description: "پاسخ خودکار به کامنت‌های تشکر.",
    active: true,
  },
  {
    title: "پاسخ خوش‌آمدگویی",
    description: "ارسال پیام برای کامنت‌های جدید.",
    active: false,
  },
];

const AutomaticComments = () => {
  return (
    <Box>
      <PageHeader
        title="کامنت‌های خودکار"
        description="مدیریت پاسخ خودکار به کامنت‌ها"
        icon={ChatRounded}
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
            قانون جدید
          </Button>
        }
      />

      <Card
        sx={{
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "none",
          overflow: "hidden",
        }}
      >
        <CardContent sx={{ p: 0 }}>
          {rules.map((rule, index) => (
            <Box key={rule.title}>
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
                  direction={{
                    xs: "column",
                    md: "row",
                  }}
                  spacing={2.5}
                  sx={{
                    alignItems: {
                      xs: "stretch",
                      md: "center",
                    },
                  }}
                >
                  {/* Rule Icon */}
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      flexShrink: 0,
                      borderRadius: 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: rule.active ? "primary.main" : "action.selected",
                      color: rule.active
                        ? "primary.contrastText"
                        : "text.secondary",
                    }}
                  >
                    <ChatRounded fontSize="small" />
                  </Box>

                  {/* Content */}
                  <Box
                    sx={{
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        flexWrap: "wrap",
                      }}
                    >
                      <Typography variant="subtitle1" fontWeight={700}>
                        {rule.title}
                      </Typography>

                      <Chip
                        label={rule.active ? "فعال" : "غیرفعال"}
                        size="small"
                        color={rule.active ? "success" : "default"}
                        variant={rule.active ? "filled" : "outlined"}
                        sx={{
                          fontWeight: 600,
                          borderRadius: 1.5,
                        }}
                      />
                    </Box>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        mt: 0.75,
                        lineHeight: 1.8,
                      }}
                    >
                      {rule.description}
                    </Typography>
                  </Box>

                  {/* Actions */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: {
                        xs: "flex-end",
                        md: "initial",
                      },
                      gap: 0.5,
                      flexShrink: 0,
                    }}
                  >
                    <Tooltip title={rule.active ? "غیرفعال کردن" : "فعال کردن"}>
                      <Switch defaultChecked={rule.active} size="small" />
                    </Tooltip>

                    <Tooltip title="ویرایش">
                      <IconButton
                        size="small"
                        sx={{
                          color: "text.secondary",
                        }}
                      >
                        <EditRounded fontSize="small" />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="حذف">
                      <IconButton
                        size="small"
                        sx={{
                          color: "error.main",

                          "&:hover": {
                            bgcolor: "error.50",
                          },
                        }}
                      >
                        <DeleteOutlineRounded fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Stack>
              </Box>

              {index < rules.length - 1 && <Divider />}
            </Box>
          ))}
        </CardContent>
      </Card>
    </Box>
  );
};

export default AutomaticComments;

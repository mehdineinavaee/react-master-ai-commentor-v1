import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Stack,
  Switch,
  Typography,
  Divider,
  Tooltip,
} from "@mui/material";

import {
  AddRounded,
  ChatRounded,
  DeleteOutlineRounded,
  EditRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const rows = [
  {
    id: 1,
    title: "پاسخ به کامنت‌های قیمت",
    keyword: "قیمت",
    response: "سلام، برای اطلاع از قیمت لطفاً دایرکت دهید.",
    active: true,
  },
  {
    id: 2,
    title: "پاسخ به کامنت خرید",
    keyword: "خرید",
    response: "برای ثبت سفارش به لینک موجود در بیو مراجعه کنید.",
    active: true,
  },
  {
    id: 3,
    title: "پاسخ عمومی",
    keyword: "سلام",
    response: "سلام، خوشحالیم که همراه ما هستید.",
    active: false,
  },
];

const AutomationComments = () => {
  return (
    <Box>
      <PageHeader
        title="اتوماسیون کامنت"
        description="مدیریت پاسخ‌های خودکار به کامنت‌ها"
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
          {rows.map((row, index) => (
            <Box key={row.id}>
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
                      bgcolor: row.active ? "primary.main" : "action.selected",
                      color: row.active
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
                        {row.title}
                      </Typography>

                      <Chip
                        label={row.active ? "فعال" : "غیرفعال"}
                        size="small"
                        color={row.active ? "success" : "default"}
                        variant={row.active ? "filled" : "outlined"}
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
                      {row.response}
                    </Typography>

                    <Chip
                      label={`کلمه کلیدی: ${row.keyword}`}
                      size="small"
                      variant="outlined"
                      sx={{
                        mt: 1.5,
                        borderRadius: 1.5,
                      }}
                    />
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
                    <Tooltip title={row.active ? "غیرفعال کردن" : "فعال کردن"}>
                      <Switch defaultChecked={row.active} size="small" />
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

              {index < rows.length - 1 && <Divider />}
            </Box>
          ))}
        </CardContent>
      </Card>
    </Box>
  );
};

export default AutomationComments;

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  AddRounded,
  DeleteOutlineRounded,
  EditRounded,
  LinkRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const links = [
  {
    id: 1,
    title: "خرید محصول",
    url: "example.com/buy",
    clicks: 1284,
    active: true,
  },
  {
    id: 2,
    title: "مشاوره",
    url: "example.com/contact",
    clicks: 642,
    active: true,
  },
  {
    id: 3,
    title: "صفحه معرفی",
    url: "example.com/about",
    clicks: 321,
    active: false,
  },
];

const LinksList = () => {
  return (
    <Box>
      <PageHeader
        title="لیست لینک‌ها"
        description="مدیریت لینک‌های ساخته شده"
        icon={LinkRounded}
        action={
          <Button
            variant="contained"
            size="large"
            startIcon={<AddRounded />}
            sx={{
              borderRadius: 2.5,
              px: 2,
              fontWeight: 600,
              boxShadow: "none",
              "&:hover": {
                boxShadow: "none",
              },
            }}
          >
            لینک جدید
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
          {links.map((link, index) => (
            <Box key={link.id}>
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
                  direction={{ xs: "column", md: "row" }}
                  spacing={2.5}
                  sx={{
                    alignItems: {
                      xs: "stretch",
                      md: "center",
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
                      bgcolor: link.active ? "primary.main" : "action.selected",
                      color: link.active
                        ? "primary.contrastText"
                        : "text.secondary",
                    }}
                  >
                    <LinkRounded fontSize="small" />
                  </Box>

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
                        {link.title}
                      </Typography>

                      <Chip
                        label={link.active ? "فعال" : "غیرفعال"}
                        size="small"
                        color={link.active ? "success" : "default"}
                        variant={link.active ? "filled" : "outlined"}
                        sx={{
                          borderRadius: 1.5,
                          fontWeight: 600,
                        }}
                      />
                    </Box>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        mt: 0.75,
                        direction: "ltr",
                        textAlign: "right",
                        wordBreak: "break-all",
                      }}
                    >
                      {link.url}
                    </Typography>
                  </Box>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      flexShrink: 0,
                      fontWeight: 600,
                    }}
                  >
                    {link.clicks.toLocaleString("fa-IR")} کلیک
                  </Typography>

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

              {index < links.length - 1 && <Divider />}
            </Box>
          ))}
        </CardContent>
      </Card>
    </Box>
  );
};

export default LinksList;

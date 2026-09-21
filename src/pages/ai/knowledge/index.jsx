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
  DescriptionRounded,
  MenuBookRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const sources = [
  {
    id: 1,
    title: "معرفی محصولات",
    type: "PDF",
    size: "2.4 MB",
  },
  {
    id: 2,
    title: "سوالات متداول",
    type: "Text",
    size: "84 KB",
  },
  {
    id: 3,
    title: "قوانین ارسال",
    type: "PDF",
    size: "1.1 MB",
  },
];

const AIKnowledge = () => {
  return (
    <Box>
      <PageHeader
        title="پایگاه دانش"
        description="منابعی که هوش مصنوعی برای پاسخ‌گویی استفاده می‌کند"
        icon={MenuBookRounded}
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
            افزودن منبع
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
          {sources.map((source, index) => (
            <Box key={source.id}>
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
                    <DescriptionRounded />
                  </Box>

                  <Box
                    sx={{
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
                    <Typography variant="subtitle1" fontWeight={700} noWrap>
                      {source.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 0.5 }}
                    >
                      {source.size}
                    </Typography>
                  </Box>

                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{
                      alignItems: "center",
                      justifyContent: {
                        xs: "flex-end",
                        sm: "initial",
                      },
                    }}
                  >
                    <Chip
                      label={source.type}
                      size="small"
                      variant="outlined"
                      sx={{
                        borderRadius: 1.5,
                        fontWeight: 600,
                      }}
                    />

                    <Tooltip title="حذف منبع">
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
                  </Stack>
                </Stack>
              </Box>

              {index < sources.length - 1 && <Divider />}
            </Box>
          ))}
        </CardContent>
      </Card>
    </Box>
  );
};

export default AIKnowledge;

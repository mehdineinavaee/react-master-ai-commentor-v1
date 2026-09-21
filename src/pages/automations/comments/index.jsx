import { useState } from "react";

import {
  Avatar,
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
  FavoriteBorderRounded,
  MoreHorizRounded,
  SendRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import MobilePreview from "../../../components/MobilePreview";

const initialRows = [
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
  const [rows, setRows] = useState(initialRows);
  const [selectedId, setSelectedId] = useState(initialRows[0].id);

  const selectedRule = rows.find((row) => row.id === selectedId) || rows[0];

  const handleToggle = (id, checked) => {
    setRows((current) =>
      current.map((row) =>
        row.id === id
          ? {
              ...row,
              active: checked,
            }
          : row,
      ),
    );
  };

  const handleEdit = (id) => {
    setSelectedId(id);
  };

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

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 1fr) 340px",
          },
          gap: {
            xs: 3,
            lg: 5,
          },
          alignItems: "start",
        }}
      >
        {/* Rules */}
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
                  onClick={() => handleEdit(row.id)}
                  sx={{
                    px: {
                      xs: 2,
                      sm: 2.5,
                      md: 3,
                    },
                    py: 2.5,
                    cursor: "pointer",
                    transition: "background-color 0.2s ease",

                    bgcolor:
                      selectedId === row.id ? "action.hover" : "transparent",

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
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        flexShrink: 0,
                        borderRadius: 2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: row.active
                          ? "primary.main"
                          : "action.selected",
                        color: row.active
                          ? "primary.contrastText"
                          : "text.secondary",
                      }}
                    >
                      <ChatRounded fontSize="small" />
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
                      <Tooltip
                        title={row.active ? "غیرفعال کردن" : "فعال کردن"}
                      >
                        <Switch
                          checked={row.active}
                          size="small"
                          onClick={(event) => event.stopPropagation()}
                          onChange={(event) =>
                            handleToggle(row.id, event.target.checked)
                          }
                        />
                      </Tooltip>

                      <Tooltip title="ویرایش">
                        <IconButton
                          size="small"
                          onClick={(event) => {
                            event.stopPropagation();
                            handleEdit(row.id);
                          }}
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

        {/* Mobile Preview */}
        <Box
          sx={{
            position: {
              xs: "relative",
              lg: "sticky",
            },
            top: {
              lg: 24,
            },
            display: "flex",
            justifyContent: "center",
            order: {
              xs: -1,
              lg: 0,
            },
          }}
        >
          <MobilePreview>
            <Box
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                bgcolor: "background.default",
              }}
            >
              {/* Status Bar */}
              <Box
                sx={{
                  px: 2,
                  pt: 1.25,
                  pb: 0.5,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  direction: "ltr",
                }}
              >
                <Typography variant="caption" fontWeight={700}>
                  9:41
                </Typography>

                <Box
                  sx={{
                    width: 86,
                    height: 27,
                    borderRadius: 20,
                    bgcolor: "common.black",
                  }}
                />

                <Typography variant="caption" fontWeight={700}>
                  ● ▰
                </Typography>
              </Box>

              {/* Instagram Header */}
              <Box
                sx={{
                  px: 1.5,
                  py: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: "1px solid",
                  borderColor: "divider",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <Avatar
                    sx={{
                      width: 34,
                      height: 34,
                      bgcolor: "primary.main",
                      fontSize: 14,
                    }}
                  >
                    M
                  </Avatar>

                  <Box>
                    <Typography variant="body2" fontWeight={700}>
                      My Business
                    </Typography>

                    <Typography variant="caption" color="text.secondary">
                      پست‌ها
                    </Typography>
                  </Box>
                </Box>

                <MoreHorizRounded fontSize="small" />
              </Box>

              {/* Post */}
              <Box
                sx={{
                  flex: 1,
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    px: 1.5,
                    pt: 1.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      bgcolor: "secondary.main",
                      fontSize: 13,
                    }}
                  >
                    M
                  </Avatar>

                  <Typography variant="caption" fontWeight={700}>
                    my_business
                  </Typography>
                </Box>

                <Box
                  sx={{
                    mx: 1.5,
                    mt: 1.5,
                    height: 175,
                    borderRadius: 2,
                    bgcolor: "action.hover",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }}
                >
                  <Typography
                    variant="h6"
                    fontWeight={800}
                    color="text.secondary"
                  >
                    محصول جدید
                  </Typography>
                </Box>

                <Box
                  sx={{
                    px: 1.5,
                    py: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.25,
                    }}
                  >
                    <FavoriteBorderRounded fontSize="small" />
                    <ChatRounded fontSize="small" />
                    <SendRounded fontSize="small" />
                  </Box>

                  <Typography variant="caption" color="text.secondary">
                    ۱۲۳ پسند
                  </Typography>
                </Box>

                {/* Comment */}
                <Box
                  sx={{
                    px: 1.5,
                    pt: 0.5,
                  }}
                >
                  <Typography variant="caption" fontWeight={700}>
                    ali_nazari
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      mt: 0.5,
                      lineHeight: 1.7,
                    }}
                  >
                    سلام، قیمت محصول چنده؟
                  </Typography>
                </Box>

                {/* Automation Reply */}
                <Box
                  sx={{
                    mx: 1.5,
                    mt: 1.5,
                    p: 1.25,
                    borderRadius: 2,
                    bgcolor: "action.hover",
                    border: "1px solid",
                    borderColor: "divider",
                    opacity: selectedRule.active ? 1 : 0.55,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.75,
                      mb: 0.75,
                    }}
                  >
                    <ChatRounded
                      sx={{
                        fontSize: 15,
                        color: "primary.main",
                      }}
                    />

                    <Typography
                      variant="caption"
                      fontWeight={700}
                      color="primary.main"
                    >
                      پاسخ خودکار
                    </Typography>
                  </Box>

                  <Typography
                    variant="body2"
                    sx={{
                      lineHeight: 1.8,
                      whiteSpace: "pre-line",
                    }}
                  >
                    {selectedRule.response}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    px: 1.5,
                    mt: 1.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 0.75,
                    flexWrap: "wrap",
                  }}
                >
                  <Typography variant="caption" color="text.secondary">
                    فعال با:
                  </Typography>

                  <Chip
                    label={selectedRule.keyword}
                    size="small"
                    variant="outlined"
                    sx={{
                      height: 24,
                      borderRadius: 1.5,
                      fontSize: 11,
                    }}
                  />
                </Box>
              </Box>

              {/* Bottom Navigation */}
              <Box
                sx={{
                  px: 1.5,
                  py: 1,
                  borderTop: "1px solid",
                  borderColor: "divider",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-around",
                }}
              >
                <Typography fontSize={18}>⌂</Typography>
                <Typography fontSize={18}>⌕</Typography>
                <AddRounded fontSize="small" />
                <ChatRounded fontSize="small" />
                <Avatar
                  sx={{
                    width: 22,
                    height: 22,
                    fontSize: 9,
                    bgcolor: "primary.main",
                  }}
                >
                  M
                </Avatar>
              </Box>
            </Box>
          </MobilePreview>
        </Box>
      </Box>
    </Box>
  );
};

export default AutomationComments;

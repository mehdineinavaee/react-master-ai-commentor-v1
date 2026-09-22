import { useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
  Divider,
  Chip,
} from "@mui/material";

import {
  Instagram,
  ArrowBackRounded,
  LinkRounded,
  PersonRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import MobilePreview from "../../../components/MobilePreview";

const AddAccount = () => {
  const [username, setUsername] = useState("");
  const [description, setDescription] = useState("");

  return (
    <Box>
      <PageHeader
        title="افزودن اکانت اینستاگرام"
        description="اکانت اینستاگرام خود را به سیستم متصل کنید"
        icon={Instagram}
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 720px) 340px",
          },
          gap: {
            xs: 3,
            lg: 5,
          },
          alignItems: "start",
        }}
      >
        {/* Form */}
        <Card
          sx={{
            width: "100%",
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
                      bgcolor: "primary.main",
                      color: "primary.contrastText",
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
                value={username}
                onChange={(event) => setUsername(event.target.value)}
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
                value={description}
                onChange={(event) => setDescription(event.target.value)}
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
            {/* Instagram Header */}
            <Box
              sx={{
                px: 1.5,
                py: 1,
                display: "flex",
                alignItems: "center",
                gap: 1,
                borderBottom: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
              }}
            >
              <Box
                sx={{
                  width: 30,
                  height: 30,
                  flexShrink: 0,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                }}
              >
                <PersonRounded sx={{ fontSize: 17 }} />
              </Box>

              <Box
                sx={{
                  minWidth: 0,
                  flex: 1,
                }}
              >
                <Typography
                  noWrap
                  sx={{
                    fontSize: 11,
                    fontWeight: 700,
                    lineHeight: 1.4,
                  }}
                >
                  {username.trim() || "username"}
                </Typography>

                <Typography
                  noWrap
                  sx={{
                    fontSize: 9,
                    color: "text.secondary",
                    lineHeight: 1.4,
                  }}
                >
                  Instagram Account
                </Typography>
              </Box>

              <Chip
                label="اکانت"
                size="small"
                sx={{
                  height: 21,
                  borderRadius: 1.5,
                  fontSize: 8,
                  fontWeight: 600,
                  "& .MuiChip-label": {
                    px: 0.8,
                  },
                }}
              />
            </Box>

            {/* Profile */}
            <Box
              sx={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                px: 2,
                pt: 4,
              }}
            >
              <Box
                sx={{
                  width: 82,
                  height: 82,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                  mb: 1.5,
                }}
              >
                <PersonRounded sx={{ fontSize: 42 }} />
              </Box>

              <Typography
                sx={{
                  fontSize: 14,
                  fontWeight: 700,
                  textAlign: "center",
                  maxWidth: "100%",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {username.trim()
                  ? `@${username.replace(/^@/, "")}`
                  : "@username"}
              </Typography>

              <Typography
                sx={{
                  mt: 1,
                  px: 1,
                  fontSize: 10,
                  lineHeight: 1.7,
                  color: "text.secondary",
                  textAlign: "center",
                  minHeight: 34,
                  maxWidth: "90%",
                  direction: "ltr"
                }}
              >
                {description.trim() || "توضیحات اکانت اینستاگرام شما"}
              </Typography>

              <Button
                variant="contained"
                size="small"
                endIcon={<Instagram sx={{ fontSize: 15 }} />}
                sx={{
                  mt: 2,
                  borderRadius: 2,
                  fontSize: 9,
                  boxShadow: "none",
                  "& .MuiButton-endIcon": {
                    mr: 0.75,
                    ml: 0,
                  },
                  "&:hover": {
                    boxShadow: "none",
                  },
                }}
              >
                اتصال اکانت
              </Button>
            </Box>
          </MobilePreview>
        </Box>
      </Box>
    </Box>
  );
};

export default AddAccount;

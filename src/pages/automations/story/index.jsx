import { useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";

import { AutoAwesomeRounded, SaveRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const AutomationStory = () => {
  const [active, setActive] = useState(true);

  return (
    <Box>
      <PageHeader
        title="اتوماسیون استوری"
        description="مدیریت واکنش و پاسخ خودکار به استوری‌ها"
        icon={AutoAwesomeRounded}
      />

      <Card
        sx={{
          maxWidth: 850,
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "none",
          overflow: "hidden",
        }}
      >
        <CardContent
          sx={{
            p: {
              xs: 2.5,
              sm: 3,
              md: 4,
            },
          }}
        >
          <Stack spacing={3}>
            {/* Header */}
            <Box>
              <Typography variant="h6" fontWeight={700}>
                تنظیمات استوری
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.75 }}
              >
                نوع واکنش و پیام پاسخ خودکار به استوری را تنظیم کنید.
              </Typography>
            </Box>

            <Divider />

            {/* Reaction Type */}
            <FormControl fullWidth>
              <InputLabel id="story-action-label">نوع واکنش</InputLabel>

              <Select
                labelId="story-action-label"
                defaultValue="reply"
                label="نوع واکنش"
              >
                <MenuItem value="reply">پاسخ به استوری</MenuItem>

                <MenuItem value="reaction">واکنش</MenuItem>
              </Select>
            </FormControl>

            {/* Response */}
            <TextField
              label="پیام پاسخ"
              multiline
              minRows={4}
              fullWidth
              placeholder="متن پاسخ خودکار به استوری را وارد کنید..."
            />

            {/* Status */}
            <Box
              sx={{
                px: 2,
                py: 1.5,
                borderRadius: 2.5,
                bgcolor: "action.hover",
                border: "1px solid",
                borderColor: "divider",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 2,
                }}
              >
                <Box>
                  <Typography variant="body2" fontWeight={700}>
                    فعال بودن اتوماسیون
                  </Typography>

                  <Typography variant="caption" color="text.secondary">
                    پاسخ خودکار به استوری‌ها فعال باشد
                  </Typography>
                </Box>

                <Switch
                  checked={active}
                  onChange={(event) => setActive(event.target.checked)}
                />
              </Box>
            </Box>

            {/* Action */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                pt: 1,
              }}
            >
              <Button
                variant="contained"
                size="large"
                startIcon={<SaveRounded />}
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
                ذخیره تنظیمات
              </Button>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AutomationStory;

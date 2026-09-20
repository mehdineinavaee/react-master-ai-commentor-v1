import {
  Box,
  Button,
  Card,
  CardContent,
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
          borderRadius: 4,
          border: 1,
          borderColor: "divider",
        }}
      >
        <CardContent sx={{ p: { xs: 2, md: 4 } }}>
          <Stack spacing={3}>
            <Typography variant="h6" fontWeight={700}>
              تنظیمات استوری
            </Typography>

            <FormControl fullWidth>
              <InputLabel>نوع واکنش</InputLabel>

              <Select defaultValue="reply" label="نوع واکنش">
                <MenuItem value="reply">پاسخ به استوری</MenuItem>

                <MenuItem value="reaction">واکنش</MenuItem>
              </Select>
            </FormControl>

            <TextField label="پیام پاسخ" multiline minRows={4} fullWidth />

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                p: 2,
                bgcolor: "background.default",
                borderRadius: 3,
              }}
            >
              <Typography>فعال بودن اتوماسیون</Typography>

              <Switch defaultChecked />
            </Box>

            <Button
              variant="contained"
              startIcon={<SaveRounded />}
              sx={{ alignSelf: "flex-start" }}
            >
              ذخیره
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AutomationStory;

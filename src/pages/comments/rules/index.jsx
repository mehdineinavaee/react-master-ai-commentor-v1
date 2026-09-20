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
  TextField,
  Typography,
} from "@mui/material";

import { AddRounded, RuleRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const CommentRules = () => {
  return (
    <Box>
      <PageHeader
        title="قوانین کامنت"
        description="تعریف قوانین برای مدیریت کامنت‌ها"
        icon={RuleRounded}
        action={
          <Button variant="contained" startIcon={<AddRounded />}>
            قانون جدید
          </Button>
        }
      />

      <Card
        sx={{
          maxWidth: 950,
          borderRadius: 4,
          border: 1,
          borderColor: "divider",
        }}
      >
        <CardContent sx={{ p: { xs: 2, md: 4 } }}>
          <Stack spacing={3}>
            <Typography variant="h6" fontWeight={700}>
              ایجاد قانون
            </Typography>

            <Divider />

            <FormControl fullWidth>
              <InputLabel>نوع شرط</InputLabel>

              <Select defaultValue="contains" label="نوع شرط">
                <MenuItem value="contains">شامل عبارت</MenuItem>

                <MenuItem value="starts">شروع با عبارت</MenuItem>

                <MenuItem value="exact">عبارت دقیق</MenuItem>
              </Select>
            </FormControl>

            <TextField
              label="عبارت مورد نظر"
              placeholder="مثلاً قیمت"
              fullWidth
            />

            <FormControl fullWidth>
              <InputLabel>عملیات</InputLabel>

              <Select defaultValue="reply" label="عملیات">
                <MenuItem value="reply">ارسال پاسخ</MenuItem>

                <MenuItem value="hide">مخفی کردن کامنت</MenuItem>

                <MenuItem value="delete">حذف کامنت</MenuItem>
              </Select>
            </FormControl>

            <TextField label="متن پاسخ" multiline minRows={4} fullWidth />

            <Button variant="contained" sx={{ alignSelf: "flex-start" }}>
              ذخیره قانون
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default CommentRules;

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

import { AddRounded, RuleRounded, SaveRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const CommentRules = () => {
  return (
    <Box>
      <PageHeader
        title="قوانین کامنت"
        description="تعریف قوانین برای مدیریت کامنت‌ها"
        icon={RuleRounded}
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
          maxWidth: 950,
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
            <Box>
              <Typography variant="h6" fontWeight={700}>
                ایجاد قانون
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.75 }}
              >
                شرط و عملیاتی که هنگام شناسایی کامنت اجرا می‌شود را مشخص کنید.
              </Typography>
            </Box>

            <Divider />

            <FormControl fullWidth>
              <InputLabel id="comment-condition-label">نوع شرط</InputLabel>

              <Select
                labelId="comment-condition-label"
                defaultValue="contains"
                label="نوع شرط"
              >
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
              <InputLabel id="comment-action-label">عملیات</InputLabel>

              <Select
                labelId="comment-action-label"
                defaultValue="reply"
                label="عملیات"
              >
                <MenuItem value="reply">ارسال پاسخ</MenuItem>

                <MenuItem value="hide">مخفی کردن کامنت</MenuItem>

                <MenuItem value="delete">حذف کامنت</MenuItem>
              </Select>
            </FormControl>

            <TextField
              label="متن پاسخ"
              placeholder="متن پاسخ خودکار را وارد کنید..."
              multiline
              minRows={4}
              fullWidth
            />

            <Divider />

            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-start",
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
                ذخیره قانون
              </Button>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default CommentRules;

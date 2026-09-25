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
import { SaveRounded } from "@mui/icons-material";

const AccountInformation = ({ form, onChange, onSave }) => {
  return (
    <Card
      sx={{
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
        overflow: "hidden",
      }}
    >
      <CardContent sx={{ p: { xs: 2.5, sm: 3, md: 4 } }}>
        <Stack spacing={3}>
          <Box>
            <Typography variant="h6" fontWeight={700}>
              اطلاعات حساب
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              اطلاعات اصلی حساب کاربری خود را مدیریت کنید.
            </Typography>
          </Box>

          <Divider />

          <TextField
            name="username"
            label="نام کاربری"
            value={form.username}
            onChange={onChange}
            fullWidth
            slotProps={{
              htmlInput: {
                dir: "ltr",
              },
            }}
          />

          <TextField
            name="email"
            label="ایمیل"
            type="email"
            value={form.email}
            onChange={onChange}
            fullWidth
            slotProps={{
              htmlInput: {
                dir: "ltr",
              },
            }}
          />

          <TextField
            name="mobile"
            label="شماره موبایل"
            value={form.mobile}
            onChange={onChange}
            fullWidth
            slotProps={{
              htmlInput: {
                dir: "ltr",
              },
            }}
          />

          <FormControl fullWidth>
            <InputLabel id="account-language-label">زبان</InputLabel>

            <Select
              labelId="account-language-label"
              name="language"
              value={form.language}
              label="زبان"
              onChange={onChange}
            >
              <MenuItem value="fa">فارسی</MenuItem>
              <MenuItem value="en">English</MenuItem>
            </Select>
          </FormControl>

          <Button
            variant="contained"
            size="large"
            startIcon={<SaveRounded />}
            onClick={onSave}
            sx={{
              alignSelf: "flex-start",
              borderRadius: 2.5,
              px: 2.5,
              fontWeight: 600,
              boxShadow: "none",
              "&:hover": {
                boxShadow: "none",
              },
            }}
          >
            ذخیره تغییرات
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default AccountInformation;

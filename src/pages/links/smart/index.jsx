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

import {
  LinkRounded,
  SaveRounded,
  VisibilityRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const SmartLinks = () => {
  const [active, setActive] = useState(true);

  return (
    <Box>
      <PageHeader
        title="Smart Link"
        description="ساخت لینک هوشمند برای هدایت کاربران"
        icon={LinkRounded}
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
            <TextField
              fullWidth
              label="عنوان لینک"
              placeholder="لینک خرید محصول"
            />

            <TextField
              fullWidth
              label="آدرس مقصد"
              placeholder="https://example.com"
            />

            <FormControl fullWidth>
              <InputLabel>نوع لینک</InputLabel>

              <Select defaultValue="smart" label="نوع لینک">
                <MenuItem value="smart">Smart Link</MenuItem>

                <MenuItem value="instagram">Instagram</MenuItem>

                <MenuItem value="website">Website</MenuItem>
              </Select>
            </FormControl>

            <Divider />

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box>
                <Typography fontWeight={700}>وضعیت لینک</Typography>

                <Typography variant="body2" color="text.secondary">
                  لینک برای کاربران فعال باشد
                </Typography>
              </Box>

              <Switch
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
              />
            </Box>

            <Box sx={{ display: "flex", gap: 1.5 }}>
              <Button variant="contained" startIcon={<SaveRounded />}>
                ذخیره لینک
              </Button>

              <Button variant="outlined" startIcon={<VisibilityRounded />}>
                پیش‌نمایش
              </Button>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default SmartLinks;

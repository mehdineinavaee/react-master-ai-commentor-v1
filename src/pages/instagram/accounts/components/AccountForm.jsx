import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { ArrowBackRounded, LinkRounded } from "@mui/icons-material";

const AccountForm = ({
  username,
  description,
  loading,
  onUsernameChange,
  onDescriptionChange,
  onConnect,
  onCancel,
}) => {
  return (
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

          <TextField
            label="نام کاربری اینستاگرام"
            placeholder="@username"
            fullWidth
            required
            value={username}
            disabled={loading}
            onChange={(event) => onUsernameChange(event.target.value)}
            slotProps={{
              htmlInput: {
                dir: "ltr",
              },
            }}
          />

          <TextField
            label="توضیحات"
            placeholder="توضیح کوتاهی درباره این اکانت..."
            multiline
            minRows={4}
            fullWidth
            value={description}
            disabled={loading}
            onChange={(event) => onDescriptionChange(event.target.value)}
          />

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
              onClick={onConnect}
              disabled={loading || !username.trim()}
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
              {loading ? "در حال اتصال..." : "اتصال اکانت"}
            </Button>

            <Button
              variant="outlined"
              size="large"
              startIcon={<ArrowBackRounded />}
              onClick={onCancel}
              disabled={loading}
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
  );
};

export default AccountForm;

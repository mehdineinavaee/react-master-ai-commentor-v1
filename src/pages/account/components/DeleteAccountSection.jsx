import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import { DeleteRounded } from "@mui/icons-material";

const DeleteAccountSection = ({ onDelete }) => {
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
        <Stack spacing={2.5}>
          <Box>
            <Typography variant="h6" fontWeight={700} color="error.main">
              حذف حساب
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              حذف حساب یک عملیات دائمی است و اطلاعات حساب قابل بازیابی نخواهد
              بود.
            </Typography>
          </Box>

          <Divider />

          <Button
            color="error"
            variant="outlined"
            size="large"
            startIcon={<DeleteRounded />}
            onClick={onDelete}
            sx={{
              alignSelf: "flex-start",
              borderRadius: 2.5,
              px: 2.5,
              fontWeight: 600,
            }}
          >
            حذف حساب
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default DeleteAccountSection;

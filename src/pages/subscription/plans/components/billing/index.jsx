import PageHeader from "../../../../../components/PageHeader";
import { Chip, Paper, Stack, Switch, Typography } from "@mui/material";

const Billing = ({ yearly, setYearly }) => {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={2}
      sx={{
        mb: 2.5,
        alignItems: { xs: "stretch", sm: "center" },
        justifyContent: "space-between",
      }}
    >
      {/* Header */}
      <PageHeader
        title="انتخاب پلن"
        description="هر زمان که بخواهید می‌توانید پلن خود را تغییر دهید"
      />

      <Paper
        elevation={0}
        sx={{
          p: 0.5,
          borderRadius: 2.5,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "none",
          display: "flex",
          alignItems: "center",
          width: { xs: "100%", sm: "auto" },
          justifyContent: { xs: "space-between", sm: "initial" },
        }}
      >
        <Typography
          variant="caption"
          fontWeight={!yearly ? 700 : 400}
          sx={{ px: 1 }}
        >
          ماهانه
        </Typography>

        <Switch
          size="small"
          checked={yearly}
          onChange={(event) => setYearly(event.target.checked)}
        />

        <Typography
          variant="caption"
          fontWeight={yearly ? 700 : 400}
          sx={{ pr: 1 }}
        >
          سالانه
        </Typography>

        <Chip
          label="۲ ماه رایگان"
          size="small"
          color="success"
          sx={{
            height: 24,
            borderRadius: 1.5,
            fontSize: 10,
            fontWeight: 800,
            ml: 0.5,
          }}
        />
      </Paper>
    </Stack>
  );
};

export default Billing;

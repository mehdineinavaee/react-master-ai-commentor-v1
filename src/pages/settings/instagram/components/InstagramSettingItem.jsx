import { Box, Switch, Typography } from "@mui/material";

export default function InstagramSettingItem({
  title,
  description,
  checked,
  onChange,
}) {
  return (
    <Box
      sx={{
        p: 2,
        borderRadius: 2.5,
        bgcolor: "action.hover",
        border: "1px solid",
        borderColor: "divider",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
        transition: "background-color 0.2s ease",
        "&:hover": {
          bgcolor: "action.selected",
        },
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="body1" fontWeight={600}>
          {title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mt: 0.5,
            lineHeight: 1.7,
          }}
        >
          {description}
        </Typography>
      </Box>

      <Switch checked={checked} onChange={onChange} color="primary" />
    </Box>
  );
}

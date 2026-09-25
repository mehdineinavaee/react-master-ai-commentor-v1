import { Box, Typography } from "@mui/material";

const PageHeader = ({ title, description, icon: Icon, action }) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: { xs: "flex-start", md: "center" },
        justifyContent: "space-between",
        gap: 2,
        mb: 3,
        flexDirection: { xs: "column", md: "row" },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
        }}
      >
        {Icon && (
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 3,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: (theme) =>
                theme.gradient?.primary || theme.palette.primary.main,
              color: "white",
              boxShadow: (theme) => theme.shadow?.sm || "none",
            }}
          >
            <Icon />
          </Box>
        )}

        <Box>
          <Typography variant="h5" fontWeight={700}>
            {title}
          </Typography>

          {description && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {description}
            </Typography>
          )}
        </Box>
      </Box>

      {action && <Box>{action}</Box>}
    </Box>
  );
};

export default PageHeader;

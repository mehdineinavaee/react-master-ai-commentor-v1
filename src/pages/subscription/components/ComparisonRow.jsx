import { Box, Typography } from "@mui/material";
import { CheckRounded } from "@mui/icons-material";

const ComparisonRow = ({ title, values, header = false }) => {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "2fr repeat(4, 1fr)",
        alignItems: "center",
        minHeight: 55,
        px: 2,
        borderBottom: "1px solid",
        borderColor: "divider",
        bgcolor: header ? "action.hover" : "background.paper",
        "&:last-child": {
          borderBottom: 0,
        },
      }}
    >
      <Typography
        sx={{
          fontSize: 12,
          fontWeight: header ? 800 : 600,
        }}
      >
        {title}
      </Typography>

      {values.map((value, index) => (
        <Box key={index} sx={{ textAlign: "center" }}>
          {typeof value === "boolean" ? (
            value ? (
              <CheckRounded
                sx={{
                  color: "success.main",
                  fontSize: 19,
                }}
              />
            ) : (
              <Typography color="text.disabled">—</Typography>
            )
          ) : (
            <Typography
              sx={{
                fontSize: 11,
                fontWeight: 700,
              }}
            >
              {value}
            </Typography>
          )}
        </Box>
      ))}
    </Box>
  );
};

export default ComparisonRow;

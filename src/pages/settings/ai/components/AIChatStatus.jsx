import { Box, Chip } from "@mui/material";

import { modelNames } from "../data/aiData";

export default function AIChatStatus({ settings }) {
  return (
    <Box
      dir="rtl"
      sx={{
        px: 1.5,
        pt: 1.25,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 0.75,
        }}
      >
        <Chip
          label={modelNames[settings.model]}
          size="small"
          sx={{
            height: 21,
            borderRadius: 1.5,
            fontSize: 8,
            fontWeight: 600,
            "& .MuiChip-label": {
              px: 0.8,
            },
          }}
        />

        <Chip
          label={`حداکثر ${settings.maxResponseLength} کاراکتر`}
          size="small"
          variant="outlined"
          sx={{
            height: 21,
            borderRadius: 1.5,
            fontSize: 8,
            "& .MuiChip-label": {
              px: 0.8,
            },
          }}
        />
      </Box>
    </Box>
  );
}

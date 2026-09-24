import {
  Box,
  Card,
  CardContent,
  Chip,
  InputAdornment,
  Stack,
  TextField,
} from "@mui/material";

import { SearchRounded } from "@mui/icons-material";

export default function SearchCategories({
  search,
  setSearch,
  category,
  setCategory,
  categories,
}) {
  return (
    <Card
      sx={{
        mb: 3,
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
        overflow: "hidden",
      }}
    >
      <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
        <Stack spacing={2.5}>
          <TextField
            fullWidth
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="جستجو در آموزش‌ها..."
            slotProps={{
              htmlInput: {
                dir: "rtl",
              },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRounded color="action" />
                  </InputAdornment>
                ),
              },
            }}
          />

          <Box
            sx={{
              display: "flex",
              gap: 1,
              flexWrap: "wrap",
            }}
          >
            {categories.map((item) => (
              <Chip
                key={item}
                label={item}
                clickable
                onClick={() => setCategory(item)}
                color={category === item ? "primary" : "default"}
                variant={category === item ? "filled" : "outlined"}
                sx={{
                  borderRadius: 1.5,
                  fontWeight: 600,
                }}
              />
            ))}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}

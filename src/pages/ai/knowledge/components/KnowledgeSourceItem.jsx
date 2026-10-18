import {
  Box,
  Chip,
  Divider,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { DeleteOutlineRounded, DescriptionRounded } from "@mui/icons-material";

const KnowledgeSourceItem = ({ source, showDivider, onDelete }) => {
  return (
    <Box>
      <Box
        sx={{
          px: { xs: 2, sm: 2.5, md: 3 },
          py: 2.5,
          transition: "background-color 0.2s ease",
          "&:hover": {
            bgcolor: "action.hover",
          },
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{
            alignItems: {
              xs: "stretch",
              sm: "center",
            },
          }}
        >
          <Box
            sx={{
              width: 44,
              height: 44,
              flexShrink: 0,
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "action.hover",
              color: "primary.main",
            }}
          >
            <DescriptionRounded />
          </Box>

          <Box
            sx={{
              flex: 1,
              minWidth: 0,
            }}
          >
            <Typography variant="subtitle1" fontWeight={700} noWrap>
              {source.title}
            </Typography>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {source.size ?? "متن"}
            </Typography>
          </Box>

          <Stack
            direction="row"
            spacing={1}
            sx={{
              alignItems: "center",
              justifyContent: {
                xs: "flex-end",
                sm: "initial",
              },
            }}
          >
            <Chip
              label={source.type}
              size="small"
              variant="outlined"
              sx={{
                borderRadius: 1.5,
                fontWeight: 600,
              }}
            />

            <Tooltip title="حذف منبع">
              <IconButton
                size="small"
                onClick={() => onDelete?.(source)}
                sx={{
                  color: "error.main",
                  "&:hover": {
                    bgcolor: "error.50",
                  },
                }}
              >
                <DeleteOutlineRounded fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
        </Stack>
      </Box>

      {showDivider && <Divider />}
    </Box>
  );
};

export default KnowledgeSourceItem;

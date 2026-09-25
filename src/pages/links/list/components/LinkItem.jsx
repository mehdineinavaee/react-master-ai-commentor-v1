import {
  Box,
  Chip,
  Divider,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  DeleteOutlineRounded,
  EditRounded,
  LinkRounded,
} from "@mui/icons-material";

const LinkItem = ({ link, showDivider }) => {
  const statusLabel = link.active ? "فعال" : "غیرفعال";
  const statusColor = link.active ? "success" : "default";
  const statusVariant = link.active ? "filled" : "outlined";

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
          direction={{ xs: "column", md: "row" }}
          spacing={2.5}
          sx={{
            alignItems: {
              xs: "stretch",
              md: "center",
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
              bgcolor: link.active ? "primary.main" : "action.selected",
              color: link.active ? "primary.contrastText" : "text.secondary",
            }}
          >
            <LinkRounded fontSize="small" />
          </Box>

          <Box
            sx={{
              flex: 1,
              minWidth: 0,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                flexWrap: "wrap",
              }}
            >
              <Typography variant="subtitle1" fontWeight={700}>
                {link.title}
              </Typography>

              <Chip
                label={statusLabel}
                size="small"
                color={statusColor}
                variant={statusVariant}
                sx={{
                  borderRadius: 1.5,
                  fontWeight: 600,
                }}
              />
            </Box>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                mt: 0.75,
                direction: "ltr",
                textAlign: "left",
                wordBreak: "break-all",
              }}
            >
              {link.url}
            </Typography>
          </Box>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              flexShrink: 0,
              fontWeight: 600,
            }}
          >
            {link.clicks} کلیک
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: {
                xs: "flex-end",
                md: "initial",
              },
              gap: 0.5,
              flexShrink: 0,
            }}
          >
            <Tooltip title="ویرایش">
              <IconButton
                size="small"
                sx={{
                  color: "text.secondary",
                }}
              >
                <EditRounded fontSize="small" />
              </IconButton>
            </Tooltip>

            <Tooltip title="حذف">
              <IconButton
                size="small"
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
          </Box>
        </Stack>
      </Box>

      {showDivider ? <Divider /> : null}
    </Box>
  );
};

export default LinkItem;

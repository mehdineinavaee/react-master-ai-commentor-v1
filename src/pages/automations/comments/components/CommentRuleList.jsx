import {
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  IconButton,
  Stack,
  Switch,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  ChatRounded,
  DeleteOutlineRounded,
  EditRounded,
} from "@mui/icons-material";

const CommentRuleList = ({
  rows,
  selectedId,
  onSelect,
  onToggle,
  onEdit,
  onDelete,
}) => {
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
      <CardContent sx={{ p: 0 }}>
        {rows.map((row, index) => (
          <Box key={row.id}>
            <Box
              onClick={() => onSelect(row.id)}
              sx={{
                px: {
                  xs: 2,
                  sm: 2.5,
                  md: 3,
                },
                py: 2.5,
                cursor: "pointer",
                transition: "background-color 0.2s ease",
                bgcolor: selectedId === row.id ? "action.hover" : "transparent",
                "&:hover": {
                  bgcolor: "action.hover",
                },
              }}
            >
              <Stack
                direction={{
                  xs: "column",
                  md: "row",
                }}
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
                    bgcolor: row.active ? "primary.main" : "action.selected",
                    color: row.active
                      ? "primary.contrastText"
                      : "text.secondary",
                  }}
                >
                  <ChatRounded fontSize="small" />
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
                      {row.title}
                    </Typography>

                    <Chip
                      label={row.active ? "فعال" : "غیرفعال"}
                      size="small"
                      color={row.active ? "success" : "default"}
                      variant={row.active ? "filled" : "outlined"}
                      sx={{
                        fontWeight: 600,
                        borderRadius: 1.5,
                      }}
                    />
                  </Box>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mt: 0.75,
                      lineHeight: 1.8,
                    }}
                  >
                    {row.response}
                  </Typography>

                  <Chip
                    label={`کلمه کلیدی: ${row.keyword}`}
                    size="small"
                    variant="outlined"
                    sx={{
                      mt: 1.5,
                      borderRadius: 1.5,
                    }}
                  />
                </Box>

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
                  <Tooltip title={row.active ? "غیرفعال کردن" : "فعال کردن"}>
                    <Switch
                      checked={row.active}
                      size="small"
                      onClick={(event) => event.stopPropagation()}
                      onChange={(event) =>
                        onToggle(row.id, event.target.checked)
                      }
                    />
                  </Tooltip>

                  <Tooltip title="ویرایش">
                    <IconButton
                      size="small"
                      onClick={(event) => {
                        event.stopPropagation();
                        onEdit(row.id);
                      }}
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
                      onClick={(event) => {
                        event.stopPropagation();
                        onDelete(row.id);
                      }}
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

            {index < rows.length - 1 && <Divider />}
          </Box>
        ))}
      </CardContent>
    </Card>
  );
};

export default CommentRuleList;

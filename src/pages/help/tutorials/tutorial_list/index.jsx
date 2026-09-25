import { AccessTimeRounded, ArrowBackRounded } from "@mui/icons-material";

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

export default function TutorialList({ tutorials }) {
  return (
    <Grid container spacing={{ xs: 2, sm: 3 }}>
      {tutorials.map((tutorial) => {
        const Icon = tutorial.icon;

        return (
          <Grid key={tutorial.id} size={{ xs: 12, sm: 6, lg: 4 }}>
            <Card
              sx={{
                height: "100%",
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
                boxShadow: "none",
                overflow: "hidden",
                transition: "border-color 0.2s ease",
                "&:hover": {
                  borderColor: "primary.main",
                },
              }}
            >
              <CardContent
                sx={{
                  height: "100%",
                  p: { xs: 2.5, sm: 3 },
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{
                    alignItems: "flex-start",
                  }}
                >
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      flexShrink: 0,
                      borderRadius: 2,
                      bgcolor: "action.hover",
                      color: "primary.main",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Icon />
                  </Box>

                  <Box
                    sx={{
                      minWidth: 0,
                      flex: 1,
                    }}
                  >
                    <Typography
                      variant="h6"
                      fontWeight={700}
                      sx={{
                        lineHeight: 1.5,
                      }}
                    >
                      {tutorial.title}
                    </Typography>

                    <Chip
                      label={tutorial.category}
                      size="small"
                      color="primary"
                      variant="outlined"
                      sx={{
                        mt: 1,
                        borderRadius: 1.5,
                        fontWeight: 600,
                      }}
                    />
                  </Box>
                </Stack>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mt: 2,
                    lineHeight: 1.9,
                    flex: 1,
                  }}
                >
                  {tutorial.description}
                </Typography>

                <Divider sx={{ my: 2.5 }} />

                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={1.5}
                  sx={{
                    alignItems: {
                      xs: "flex-start",
                      sm: "center",
                    },
                    justifyContent: "space-between",
                  }}
                >
                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{
                      alignItems: "center",
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={0.5}
                      sx={{
                        alignItems: "center",
                      }}
                    >
                      <AccessTimeRounded sx={{ fontSize: 18 }} color="action" />

                      <Typography variant="body2" color="text.secondary">
                        {tutorial.duration}
                      </Typography>
                    </Stack>

                    <Chip
                      label={tutorial.level}
                      size="small"
                      variant="outlined"
                      sx={{
                        borderRadius: 1.5,
                        fontWeight: 500,
                      }}
                    />
                  </Stack>

                  <Button
                    size="small"
                    endIcon={<ArrowBackRounded />}
                    sx={{
                      borderRadius: 2,
                      fontWeight: 600,
                    }}
                  >
                    مشاهده آموزش
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
}

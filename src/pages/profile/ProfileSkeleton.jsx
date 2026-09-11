import {
  Box,
  Card,
  CardContent,
  Divider,
  Grid,
  Skeleton,
  Stack,
} from "@mui/material";

const softCardSx = {
  border: "1px solid",
  borderColor: "divider",
  borderRadius: 4,
  backgroundColor: "background.paper",
  overflow: "hidden",
};

const ProfileSkeleton = () => {
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 1600,
        mx: "auto",
        direction: "ltr",
        pb: 4,
      }}
    >
      <Grid
        container
        spacing={3}
        sx={{
          alignItems: "flex-start",
        }}
      >
        {/* =====================================================
            Summary Skeleton
        ====================================================== */}

        <Grid
          size={{
            xs: 12,
            md: 4,
            lg: 3,
          }}
        >
          <Card sx={softCardSx}>
            <CardContent
              sx={{
                p: {
                  xs: 3,
                  sm: 3.5,
                },
              }}
            >
              <Stack
                spacing={2}
                sx={{
                  alignItems: "center",
                }}
              >
                <Skeleton
                  variant="circular"
                  sx={{
                    width: {
                      xs: 120,
                      sm: 145,
                    },
                    height: {
                      xs: 120,
                      sm: 145,
                    },
                  }}
                />

                <Box
                  sx={{
                    width: "100%",
                    textAlign: "center",
                  }}
                >
                  <Skeleton
                    variant="text"
                    width="65%"
                    height={35}
                    sx={{ mx: "auto" }}
                  />

                  <Skeleton
                    variant="text"
                    width="40%"
                    height={25}
                    sx={{ mx: "auto" }}
                  />
                </Box>
              </Stack>

              <Divider sx={{ my: 3 }} />

              <Skeleton variant="text" width="35%" height={25} />

              <Skeleton
                variant="rounded"
                height={8}
                sx={{
                  mt: 1,
                  borderRadius: 10,
                }}
              />

              <Divider sx={{ my: 3 }} />

              <Stack spacing={2}>
                <Stack
                  direction="row"
                  spacing={1.5}
                  sx={{ alignItems: "center" }}
                >
                  <Skeleton variant="rounded" width={38} height={38} />

                  <Box sx={{ flex: 1 }}>
                    <Skeleton width="35%" height={20} />
                    <Skeleton width="60%" height={24} />
                  </Box>
                </Stack>

                <Stack
                  direction="row"
                  spacing={1.5}
                  sx={{ alignItems: "center" }}
                >
                  <Skeleton variant="rounded" width={38} height={38} />

                  <Box sx={{ flex: 1 }}>
                    <Skeleton width="25%" height={20} />
                    <Skeleton width="50%" height={24} />
                  </Box>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* =====================================================
            Form Skeleton
        ====================================================== */}

        <Grid
          size={{
            xs: 12,
            md: 8,
            lg: 9,
          }}
        >
          {/* Personal */}

          <Card
            sx={{
              ...softCardSx,
              mb: 3,
            }}
          >
            <CardContent
              sx={{
                p: {
                  xs: 2.5,
                  sm: 3,
                  md: 3.5,
                },
              }}
            >
              <Stack
                direction="row"
                spacing={1.5}
                sx={{
                  mb: 3,
                  alignItems: "center",
                }}
              >
                <Skeleton variant="rounded" width={44} height={44} />

                <Box>
                  <Skeleton width={130} height={28} />
                  <Skeleton width={220} height={22} />
                </Box>
              </Stack>

              <Grid container spacing={2.5}>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                  }}
                >
                  <Skeleton variant="rounded" height={56} />
                </Grid>

                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                  }}
                >
                  <Skeleton variant="rounded" height={56} />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Location */}

          <Card
            sx={{
              ...softCardSx,
              mb: 3,
            }}
          >
            <CardContent
              sx={{
                p: {
                  xs: 2.5,
                  sm: 3,
                  md: 3.5,
                },
              }}
            >
              <Stack
                direction="row"
                spacing={1.5}
                sx={{
                  mb: 3,
                  alignItems: "center",
                }}
              >
                <Skeleton variant="rounded" width={44} height={44} />

                <Box>
                  <Skeleton width={170} height={28} />
                  <Skeleton width={240} height={22} />
                </Box>
              </Stack>

              <Grid container spacing={2.5}>
                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                  }}
                >
                  <Skeleton variant="rounded" height={56} />
                </Grid>

                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                  }}
                >
                  <Skeleton variant="rounded" height={56} />
                </Grid>

                <Grid
                  size={{
                    xs: 12,
                    md: 8,
                  }}
                >
                  <Skeleton variant="rounded" height={56} />
                </Grid>

                <Grid
                  size={{
                    xs: 12,
                    md: 4,
                  }}
                >
                  <Skeleton variant="rounded" height={56} />
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {/* Save */}

          <Card sx={softCardSx}>
            <CardContent
              sx={{
                p: {
                  xs: 2.5,
                  sm: 3,
                },
              }}
            >
              <Stack
                direction={{
                  xs: "column",
                  sm: "row",
                }}
                spacing={2}
                sx={{
                  alignItems: {
                    xs: "stretch",
                    sm: "center",
                  },
                  justifyContent: "space-between",
                }}
              >
                <Box>
                  <Skeleton width={100} height={28} />
                  <Skeleton width={220} height={22} />
                </Box>

                <Skeleton variant="rounded" width={180} height={48} />
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ProfileSkeleton;

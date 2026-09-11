import { useContext } from "react";

import {
  Avatar,
  Box,
  Chip,
  Divider,
  Grid,
  Paper,
  Skeleton,
  Typography,
} from "@mui/material";

import {
  CheckCircle,
  Home,
  LocationOn,
  MarkunreadMailbox,
  Person,
} from "@mui/icons-material";

import UsersContext from "../context/UsersContext";

const InfoItem = ({ icon, label, value, loading = false }) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "flex-start",
        gap: 1,
        px: 1.25,
        py: 1,
        minHeight: 56,
        borderRadius: 2,
        backgroundColor: "action.hover",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          width: 34,
          height: 34,
          minWidth: 34,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 1.5,
          backgroundColor: "background.paper",
          color: "primary.main",
        }}
      >
        {loading ? <Skeleton variant="rounded" width={34} height={34} /> : icon}
      </Box>

      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
            display: "block",
            lineHeight: 1.2,
          }}
        >
          {label}
        </Typography>

        {loading ? (
          <Skeleton variant="text" width="70%" height={21} />
        ) : (
          <Typography
            variant="body2"
            fontWeight={700}
            sx={{
              mt: 0.25,
              lineHeight: 1.6,
              textAlign: "justify",
              // آدرس می‌تواند چند خطی باشد
              whiteSpace: "normal",
              overflowWrap: "anywhere",
              wordBreak: "break-word",
            }}
            title={value || "-"}
          >
            {value || "-"}
          </Typography>
        )}
      </Box>
    </Box>
  );
};

const ShowAvatarSkeleton = () => {
  return (
    <Paper
      elevation={0}
      sx={{
        overflow: "hidden",
        borderRadius: 3,
      }}
    >
      {/* Gradient Header + User */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          background: (theme) =>
            `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,

          "&::after": {
            content: '""',
            position: "absolute",
            width: 190,
            height: 190,
            borderRadius: "50%",
            backgroundColor: "rgba(255,255,255,0.08)",
            top: -95,
            right: -45,
          },

          "&::before": {
            content: '""',
            position: "absolute",
            width: 135,
            height: 135,
            borderRadius: "50%",
            backgroundColor: "rgba(255,255,255,0.06)",
            bottom: -75,
            left: -40,
          },
        }}
      >
        <Box sx={{ height: { xs: 105, sm: 115 } }} />

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: { xs: -9, sm: -9.5 },
            position: "relative",
            zIndex: 2,
          }}
        >
          <Skeleton
            variant="circular"
            sx={{
              width: { xs: 175, sm: 195 },
              height: { xs: 175, sm: 195 },
              border: "6px solid",
              borderColor: "background.paper",
            }}
          />
        </Box>

        <Box
          sx={{
            px: 2,
            pt: 1,
            pb: 1.75,
            textAlign: "center",
            position: "relative",
            zIndex: 2,
          }}
        >
          <Skeleton
            variant="text"
            width="35%"
            height={32}
            sx={{ mx: "auto" }}
          />

          <Skeleton
            variant="text"
            width="25%"
            height={22}
            sx={{ mx: "auto" }}
          />

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 0.75,
              mt: 0.75,
            }}
          >
            <Skeleton variant="rounded" width={90} height={26} />
            <Skeleton variant="rounded" width={80} height={26} />
          </Box>
        </Box>
      </Box>

      <Box sx={{ p: { xs: 1.5, sm: 2 } }}>
        <Skeleton variant="text" width={130} height={26} sx={{ mb: 1 }} />

        <Grid container spacing={1}>
          {Array.from({ length: 4 }).map((_, index) => (
            <Grid key={index} size={{ xs: 6, sm: 3 }}>
              <InfoItem loading />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Paper>
  );
};

const ShowAvatar = ({ user, loading = false }) => {
  const { baseProfileUrl } = useContext(UsersContext);

  if (loading || !user) {
    return <ShowAvatarSkeleton />;
  }

  const profile = user?.profile;
  const profileImage = profile?.image?.trim();

  const profileImageUrl = profileImage
    ? `${baseProfileUrl}${profileImage}`
    : undefined;

  const fullName =
    user?.full_name ||
    [user?.first_name, user?.last_name].filter(Boolean).join(" ") ||
    "-";

  const currentRole = user?.roles?.find(
    (role) => String(role.id) === String(user?.current_role_id),
  );

  const roleName = currentRole?.role_name || "-";
  const isActive = Boolean(user?.is_active);

  const provinceName = profile?.province?.name || "-";
  const cityName = profile?.city?.name || "-";

  return (
    <Paper
      elevation={0}
      sx={{
        overflow: "hidden",
        borderRadius: 3,
        mt: 4,
      }}
    >
      {/* Gradient Header + User Information */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",

          background: (theme) =>
            `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,

          "&::after": {
            content: '""',
            position: "absolute",
            width: 190,
            height: 190,
            borderRadius: "50%",
            backgroundColor: "rgba(255,255,255,0.08)",
            top: -95,
            right: -45,
          },

          "&::before": {
            content: '""',
            position: "absolute",
            width: 135,
            height: 135,
            borderRadius: "50%",
            backgroundColor: "rgba(255,255,255,0.06)",
            bottom: -75,
            left: -40,
          },
        }}
      >
        {/* Avatar */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            mt: 2
          }}
        >
          <Avatar
            src={profileImageUrl}
            alt={fullName}
            sx={{
              width: { xs: 180, sm: 200 },
              height: { xs: 180, sm: 200 },
              border: "6px solid",
              borderColor: "background.paper",
              boxShadow: 4,
              backgroundColor: "primary.main",
              fontSize: { xs: 60, sm: 68 },
              fontWeight: 700,
            }}
          >
            {!profileImage && fullName !== "-" ? fullName.charAt(0) : null}
          </Avatar>
        </Box>

        {/* User Information */}
        <Box
          sx={{
            px: { xs: 2, sm: 3 },
            pt: 1,
            pb: 1.75,
            textAlign: "center",
            position: "relative",
            zIndex: 2,
          }}
        >
          {/* Name */}
          <Typography
            variant="h5"
            fontWeight={800}
            sx={{
              color: "common.white",
              fontSize: { xs: "1.4rem", sm: "1.65rem" },
              lineHeight: 1.3,
              wordBreak: "break-word",
            }}
          >
            {fullName}
          </Typography>

          {/* Mobile */}
          <Typography
            variant="body2"
            dir="ltr"
            sx={{
              mt: 0.4,
              color: "rgba(255,255,255,0.85)",
              fontWeight: 600,
            }}
          >
            0{user?.username || ""}
          </Typography>

          {/* Role + Status */}
          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 0.75,
              mt: 0.9,
            }}
          >
            <Chip
              icon={<Person fontSize="small" />}
              label={roleName}
              size="small"
              sx={{
                color: "common.white",
                borderColor: "rgba(255,255,255,0.65)",
                backgroundColor: "rgba(255,255,255,0.10)",
                "& .MuiChip-icon": {
                  color: "common.white",
                },
              }}
              variant="outlined"
            />

            <Chip
              icon={<CheckCircle fontSize="small" />}
              label={isActive ? "فعال" : "غیرفعال"}
              size="small"
              color={isActive ? "success" : "default"}
              sx={{
                backgroundColor: "rgba(255,255,255,0.10)",
              }}
              variant="outlined"
            />
          </Box>
        </Box>
      </Box>

      {/* Profile Information */}
      <Box sx={{ p: { xs: 1.5, sm: 2 } }}>
        <Typography
          variant="subtitle1"
          fontWeight={800}
          sx={{
            mb: 1,
            ml: 2,
          }}
        >
          اطلاعات پروفایل
        </Typography>

        <Grid container spacing={1}>
          {/* Province */}
          <Grid size={{ xs: 6, sm: 4 }}>
            <InfoItem
              icon={<LocationOn fontSize="small" />}
              label="استان"
              value={provinceName}
            />
          </Grid>

          {/* City */}
          <Grid size={{ xs: 6, sm: 4 }}>
            <InfoItem
              icon={<LocationOn fontSize="small" />}
              label="شهر"
              value={cityName}
            />
          </Grid>

          {/* Zip Code */}
          <Grid size={{ xs: 12, sm: 4 }}>
            <InfoItem
              icon={<MarkunreadMailbox fontSize="small" />}
              label="کد پستی"
              value={profile?.zip_code}
            />
          </Grid>

          {/* Address */}
          <Grid size={{ xs: 12 }}>
            <InfoItem
              icon={<Home fontSize="small" />}
              label="آدرس"
              value={profile?.address}
            />
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
};

export default ShowAvatar;

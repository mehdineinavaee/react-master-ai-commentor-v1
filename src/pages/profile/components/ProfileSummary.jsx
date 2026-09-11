import { useDialogContext } from "../../../context/DialogContext";
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Divider,
  IconButton,
  LinearProgress,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";

import {
  CameraAltOutlined,
  LocationOnOutlined,
  PersonOutlineOutlined,
} from "@mui/icons-material";

const softCardSx = {
  border: "1px solid",
  borderColor: "divider",
  borderRadius: 4,
  backgroundColor: "background.paper",
  boxShadow: (theme) =>
    theme.palette.mode === "light"
      ? "0 10px 35px rgba(0, 0, 0, 0.045)"
      : "0 10px 35px rgba(0, 0, 0, 0.22)",
  overflow: "hidden",
};

const ProfileSummary = ({
  firstName,
  lastName,
  currentRole,
  currentProfileImage,
  baseProfileUrl,
  profileCompletion,
  city,
  cities,
  onOpenFilePicker,
}) => {
  const cityName =
    cities?.find((item) => String(item.id) === String(city))?.name || "-";

  const imageUrl = currentProfileImage
    ? `${baseProfileUrl}${currentProfileImage}`
    : undefined;

  const { handleShowAvatar } = useDialogContext();

  return (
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
          {/* Avatar */}

          <Box
            sx={{
              position: "relative",
            }}
          >
            <IconButton onClick={handleShowAvatar}>
              <Avatar
                src={imageUrl}
                alt={lastName || "پروفایل"}
                sx={{
                  width: {
                    xs: 120,
                    sm: 145,
                  },
                  height: {
                    xs: 120,
                    sm: 145,
                  },
                  fontSize: "2.5rem",
                  fontWeight: 800,
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                  border: "5px solid",
                  borderColor: "background.paper",
                  boxShadow: (theme) =>
                    theme.palette.mode === "light"
                      ? "0 12px 35px rgba(0,0,0,.10)"
                      : "0 12px 35px rgba(0,0,0,.35)",
                }}
              >
                {!currentProfileImage && lastName?.charAt(0)}
              </Avatar>
            </IconButton>

            <Tooltip title="تغییر تصویر">
              <IconButton
                onClick={onOpenFilePicker}
                sx={{
                  position: "absolute",
                  bottom: 3,
                  left: 3,
                  width: 40,
                  height: 40,
                  bgcolor: "background.paper",
                  color: "primary.main",
                  border: "2px solid",
                  borderColor: "divider",
                  boxShadow: "0 5px 15px rgba(0,0,0,.12)",
                  "&:hover": {
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                  },
                }}
              >
                <CameraAltOutlined fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>

          {/* Name */}

          <Box sx={{ textAlign: "center" }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
              }}
            >
              {firstName || "-"} {lastName}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                mt: 0.5,
              }}
            >
              {currentRole?.role_name ?? "کاربر سیستم"}
            </Typography>
          </Box>
        </Stack>

        <Divider sx={{ my: 3 }} />

        {/* Completion */}

        <Box>
          <Stack
            direction="row"
            sx={{
              mb: 1,
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              تکمیل پروفایل
            </Typography>

            <Typography
              variant="body2"
              color="primary.main"
              sx={{ fontWeight: 800 }}
            >
              {profileCompletion}%
            </Typography>
          </Stack>

          <LinearProgress
            variant="determinate"
            value={profileCompletion}
            sx={{
              height: 8,
              borderRadius: 10,
              bgcolor: "action.hover",
              "& .MuiLinearProgress-bar": {
                borderRadius: 10,
              },
            }}
          />
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Account Info */}

        <Stack spacing={2}>
          <InfoItem
            icon={<PersonOutlineOutlined fontSize="small" />}
            label="نام کامل"
            value={`${firstName || "-"} ${lastName || ""}`}
          />

          <InfoItem
            icon={<LocationOnOutlined fontSize="small" />}
            label="شهر"
            value={cityName}
          />
        </Stack>
      </CardContent>
    </Card>
  );
};

const InfoItem = ({ icon, label, value }) => {
  return (
    <Stack
      direction="row"
      spacing={1.5}
      sx={{
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          width: 38,
          height: 38,
          borderRadius: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "action.hover",
          color: "primary.main",
          flexShrink: 0,
        }}
      >
        {icon}
      </Box>

      <Box>
        <Typography variant="caption" color="text.secondary">
          {label}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            fontWeight: 700,
          }}
        >
          {value}
        </Typography>
      </Box>
    </Stack>
  );
};

export default ProfileSummary;

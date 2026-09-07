import { useContext } from "react";
import AuthContext from "../../context/AuthContext";
import RolesContext from "../../context/RolesContext";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Button,
} from "@mui/material";
import { DarkModeOutlined, LightModeOutlined } from "@mui/icons-material";
import { ColorModeContext } from "../../theme/ColorModeContext";
import { useTheme } from "@mui/material/styles";

export default function PublicSettings() {
  const theme = useTheme();
  const mode = theme.palette.mode;
  const colorMode = useContext(ColorModeContext);
  const { userRoles } = useContext(AuthContext);
  const { getActiveRole } = useContext(RolesContext);

  return (
    <Stack spacing={3}>
      {/* Theme Card */}
      <Card variant="outlined">
        <CardContent
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box>
            <Typography variant="h6">تم</Typography>
            <Typography variant="body2" color="text.secondary">
              {mode === "light" ? "روز" : "شب"}
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={
              mode === "dark" ? <LightModeOutlined /> : <DarkModeOutlined />
            }
            sx={{ color: theme.palette.primary.contrastText }}
            onClick={colorMode.toggleColorMode}
          >
            {mode === "dark" ? "روز" : "شب"}
          </Button>
        </CardContent>
      </Card>

      {userRoles?.length > 1 && (
        <Card variant="outlined">
          <CardContent
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Box>
              <Typography variant="h6">{lbl_active_role}</Typography>
              <Typography variant="body2" color="text.secondary">
                {getActiveRole()}
              </Typography>
            </Box>
          </CardContent>
        </Card>
      )}
    </Stack>
  );
}

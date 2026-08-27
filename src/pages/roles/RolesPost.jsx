import { useContext } from "react";
import { Fade } from "react-awesome-reveal";
import { tokens } from "../../theme";
import RolesContext from "../../context/RolesContext";
import usePermissions from "../../hooks/usePermissions";
import RolesMenu from "./RolesMenu";
import {
  Box,
  Card,
  useTheme,
  Skeleton,
  CardHeader,
  CardContent,
  Typography,
} from "@mui/material";

const RolesPost = ({ role }) => {
  const { hasPermission } = usePermissions();
  const { roles } = useContext(RolesContext);
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Box className="col-lg-3 col-md-6">
      <Fade>
        <Card sx={{ marginBottom: "30px" }}>
          <CardHeader
            action={
              roles?.loading
                ? null
                : hasPermission("roles.manage") && <RolesMenu role={role} />
            }
          />
          {roles?.loading ? (
            <CardContent>
              <Box>
                <Skeleton variant="text" height={20} width="100%" />
              </Box>
              <Box>
                <Skeleton variant="text" height={20} width="100%" />
              </Box>
              <Box>
                <Skeleton variant="text" height={20} width="100%" />
              </Box>
            </CardContent>
          ) : (
            <CardContent>
              <Fade direction="left" triggerOnce={true}>
                <Box display="flex" sx={{ justifyContent: "space-between" }}>
                  <Typography component="div" sx={{ fontWeight: 700 }}>
                    نقش:
                  </Typography>
                  <Box
                    sx={{
                      color:
                        theme.palette.mode === "light"
                          ? colors.black
                          : colors.white,
                    }}
                  >
                    {role?.role_name}
                  </Box>
                </Box>
              </Fade>
              <Fade direction="right" delay={300} triggerOnce={true}>
                <Box display="flex" sx={{ justifyContent: "space-between" }}>
                  <Typography component="div" sx={{ fontWeight: 700 }}>
                    شناسه نقش:
                  </Typography>
                  <Typography component="div">{role?.role_key}</Typography>
                </Box>
              </Fade>
              <Fade direction="left" delay={350} triggerOnce={true}>
                <Box display="flex" sx={{ justifyContent: "space-between" }}>
                  <Typography component="div" sx={{ fontWeight: 700 }}>
                    اولویت:
                  </Typography>
                  <Typography component="div">{role?.priority}</Typography>
                </Box>
              </Fade>
            </CardContent>
          )}
        </Card>
      </Fade>
    </Box>
  );
};

export default RolesPost;

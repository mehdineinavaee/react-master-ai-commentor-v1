import { useContext } from "react";
import { Link } from "react-router-dom";
import { Fade } from "react-awesome-reveal";
import { useDialogContext } from "../../context/DialogContext";
import UsersContext from "../../context/UsersContext";
import usePermissions from "../../hooks/usePermissions";
import ShowAvatar from "../../layouts/ShowAvatar";
import {
  Avatar,
  Box,
  Card,
  useTheme,
  IconButton,
  Skeleton,
  CardHeader,
  Stack,
  styled,
  Badge,
  CardContent,
  Typography,
} from "@mui/material";
import UsersMenu from "./UsersMenu";

const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    backgroundColor: "#44b700",
    color: "#44b700",
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
    "&::after": {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      borderRadius: "50%",
      animation: "ripple 1.2s infinite ease-in-out",
      border: "1px solid currentColor",
      content: '""',
    },
  },
  "@keyframes ripple": {
    "0%": {
      transform: "scale(.8)",
      opacity: 1,
    },
    "100%": {
      transform: "scale(2.4)",
      opacity: 0,
    },
  },
}));

const UsersPost = ({ user }) => {
  const { hasPermission } = usePermissions();
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const { handleOpenDialog } = useDialogContext();
  const { baseProfileUrl, users } = useContext(UsersContext);
  const profileImage = user?.profile?.image?.trim();

  return (
    <Box className="col-lg-3 col-md-6">
      <Fade>
        <Card sx={{ marginBottom: "30px" }}>
          <CardHeader
            avatar={
              users?.loading ? (
                <Skeleton
                  animation="wave"
                  variant="circular"
                  width={40}
                  height={40}
                />
              ) : (
                <Stack direction="row" spacing={2}>
                  <Fade direction="up" triggerOnce={true}>
                    <IconButton
                      onClick={() =>
                        handleOpenDialog("lg", "", <ShowAvatar user={user} />)
                      }
                    >
                      <StyledBadge
                        overlap="circular"
                        anchorOrigin={{
                          vertical: "bottom",
                          horizontal: "left",
                        }}
                        variant={
                          Number(user?.current_login_role_id) === 1
                            ? "standard"
                            : "dot"
                        }
                      >
                        <Avatar
                          sx={{
                            bgcolor:
                              theme.palette.mode === "light"
                                ? colors.primary[500]
                                : colors.secondary[500],
                          }}
                          src={
                            profileImage
                              ? `${baseProfileUrl}${profileImage}`
                              : undefined
                          }
                        />
                      </StyledBadge>
                    </IconButton>
                  </Fade>
                </Stack>
              )
            }
            action={
              users?.loading
                ? null
                : hasPermission("users.manage") && <UsersMenu user={user} />
            }
            title={
              users?.loading ? (
                <Skeleton variant="text" height={15} width="80%" />
              ) : (
                <Fade direction="left" triggerOnce={true}>
                  <Link to={`/admin/users/${user?.id}`}>
                    <span
                      style={{
                        color: "primary.main",
                      }}
                    >
                      {user?.full_name}
                    </span>
                  </Link>
                </Fade>
              )
            }
            subheader={
              users?.loading ? (
                <Skeleton variant="text" height={10} width="40%" />
              ) : (
                <Fade direction="left" delay={300} triggerOnce={true}>
                  {Number(user?.current_login_role_id) === 1 ? (
                    <span>آفلاین</span>
                  ) : (
                    <span>آنلاین</span>
                  )}
                </Fade>
              )
            }
          />
          {users?.loading ? (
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
                <Box display="flex" sx={{ justifyContent: "center" }}>
                  <Typography component="div" sx={{ fontWeight: 700 }}>
                    نقش:
                  </Typography>
                  <Box>
                    {user?.roles.map((role, index) =>
                      index + 1 === user?.roles?.length ? (
                        <Typography
                          component="div"
                          style={{ display: "inline-block" }}
                          key={index}
                        >
                          <Typography component="div">
                            {role?.role_name}
                          </Typography>
                        </Typography>
                      ) : (
                        <Typography
                          component="div"
                          style={{ display: "inline-block" }}
                          key={index}
                        >
                          <Typography component="div">
                            {role?.role_name}،&nbsp;
                          </Typography>
                        </Typography>
                      ),
                    )}
                  </Box>
                </Box>
              </Fade>
              <Fade direction="right" delay={300} triggerOnce={true}>
                <Box display="flex" sx={{ justifyContent: "center" }}>
                  <Typography component="div" sx={{ fontWeight: 700 }}>
                    نام کاربری:
                  </Typography>
                  <Typography component="div">{user?.username}</Typography>
                </Box>
              </Fade>
              <Fade direction="left" delay={350} triggerOnce={true}>
                <Box display="flex" sx={{ justifyContent: "center" }}>
                  <Typography component="div" sx={{ fontWeight: 700 }}>
                    حساب کاربری:
                  </Typography>
                  <Typography component="div">
                    {user?.active_account === 0
                      ? typography_inactive
                      : typography_active}
                  </Typography>
                </Box>
              </Fade>
              <Fade direction="right" delay={400} triggerOnce={true}>
                <Box display="flex" sx={{ justifyContent: "center" }}>
                  <Typography component="div" sx={{ fontWeight: 700 }}>
                    تعلیق:
                  </Typography>
                  <Typography component="div">
                    {user?.is_suspended === 0
                      ? typography_inactive
                      : typography_active}
                  </Typography>
                </Box>
              </Fade>
              <Fade direction="left" delay={450} triggerOnce={true}>
                <Box display="flex" sx={{ justifyContent: "center" }}>
                  <Typography component="div" sx={{ fontWeight: 700 }}>
                    مسدود:
                  </Typography>
                  <Typography component="div">
                    {user?.is_blocked === 0
                      ? typography_inactive
                      : typography_active}
                  </Typography>
                </Box>
              </Fade>
            </CardContent>
          )}
        </Card>
      </Fade>
    </Box>
  );
};

export default UsersPost;

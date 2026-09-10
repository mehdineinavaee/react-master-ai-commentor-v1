import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Fade } from "react-awesome-reveal";
import PropTypes from "prop-types";
import { useDialogContext } from "../../context/DialogContext";
import UsersContext from "../../context/UsersContext";
import UserInfo from "./UserInfo";
import ShowAvatar from "../../layouts/ShowAvatar";
import {
  Avatar,
  Box,
  Grid,
  IconButton,
  Skeleton,
  Stack,
  Tab,
  Tabs,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3, minHeight: "450px" }}>
          <Box sx={{ textAlign: "justify" }}>{children}</Box>
        </Box>
      )}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

const ShowUserInfo = () => {
  const { id: userId } = useParams();

  const { baseProfileUrl, getUserById, userDetails } = useContext(UsersContext);
  const { handleOpenDialog } = useDialogContext();

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  useEffect(() => {
    getUserById(userId);
    // نیازی به eslint-disable نیست چون getUserById با useCallback پایدار شده است
  }, [userId, getUserById]);

  return (
    <Grid container>
      <Grid size={{ xs: 12, sm: 12, md: 12, lg: 3, xl: 3 }}>
        <Fade direction="up" triggerOnce={true}>
          {userDetails?.loading ? (
            <Box display="flex" sx={{ justifyContent: "center" }}>
              <Skeleton
                sx={{ width: "200px", height: "200px" }}
                animation="wave"
                variant="circular"
              />
            </Box>
          ) : (
            <Box display="flex" sx={{ justifyContent: "center" }}>
              <IconButton
                onClick={() =>
                  handleOpenDialog("lg", "", <ShowAvatar user={userDetails?.user} />)
                }
              >
                <Avatar
                  sx={{ width: "200px", height: "200px" }}
                  src={baseProfileUrl + userDetails?.user?.profile?.image}
                />
              </IconButton>
            </Box>
          )}
        </Fade>
      </Grid>
      <Grid size={{ xs: 12, sm: 12, md: 12, lg: 9, xl: 9 }}>
        <Box sx={{ margin: isMobile ? "20px 0 0 30px" : "0 0 0 30px" }}>
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <Tabs
              value={value}
              onChange={handleChange}
              variant="scrollable"
              scrollButtons
              allowScrollButtonsMobile
              aria-label="scrollable force tabs example"
            >
              <Tab label="مشخصات" {...a11yProps(0)} />
              <Tab label="زندگی‌نامه" {...a11yProps(1)} />
            </Tabs>
          </Box>
          <CustomTabPanel value={value} index={0}>
            <Stack direction="column" spacing={2}>
              <UserInfo title="نام و نام خانوادگی:" value={userDetails?.user?.full_name} />
              {userDetails?.user?.roles?.map((role, index) => (
                <UserInfo
                  key={index}
                  title={`نقش ${index + 1}:`}
                  value={role?.role_name}
                />
              ))}
              <UserInfo title="استان:" value={userDetails?.user?.profile?.province} />
              <UserInfo title="شهرستان:" value={userDetails?.user?.profile?.city?.name} />
              <UserInfo title="آدرس:" value={userDetails?.user?.profile?.address} />
              <UserInfo title="کد پستی:" value={userDetails?.user?.profile?.zip_code} />
              <UserInfo title="نام کاربری:" value={userDetails?.user?.profile?.username} />
            </Stack>
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <Fade direction="up" triggerOnce={true}>
              {userDetails?.user?.biography ? (
                <Typography style={{ direction: "rtl" }} color="text.primary">
                  {userDetails?.user?.biography}
                </Typography>
              ) : (
                <Skeleton variant="text" height={20} width="100%" />
              )}
            </Fade>
          </CustomTabPanel>
        </Box>
      </Grid>
    </Grid>
  );
};

export default ShowUserInfo;

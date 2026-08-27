import { useContext } from "react";
import UsersContext from "../context/UsersContext";
import { useDialogContext } from "../context/DialogContext";
import {
  Stack,
  Avatar,
  Skeleton,
  Grid,
  Typography,
  DialogTitle,
  IconButton,
} from "@mui/material";
import { Close } from "@mui/icons-material";

const ShowAvatar = ({ user }) => {
  const { baseProfileUrl } = useContext(UsersContext);
  const { handleCloseDialog } = useDialogContext();
  const avatarStyle = { width: 300, height: 300, marginBottom: "20px" };

  return (
    <>
      <DialogTitle sx={{ m: 0, p: 2 }}>
        <IconButton
          aria-label="close"
          onClick={handleCloseDialog}
          sx={(theme) => ({
            position: "absolute",
            right: 8,
            top: 8,
            color: theme.palette.grey[500],
          })}
        >
          <Close />
        </IconButton>
      </DialogTitle>
      <Grid container rowSpacing={3} columnSpacing={2}>
        <Grid size={{ xs: 12, sm: 12, md: 12, lg: 4, xl: 4 }}>
          <Grid
            container
            rowSpacing={1}
            columnSpacing={1}
            sx={{ marginBottom: "20px", justifyContent: "center" }}
          >
            <Stack direction="row" sx={{ justifyContent: "center" }}>
              {user?.profile?.trim() ? (
                <Avatar
                  src={baseProfileUrl + user.profile}
                  alt={user?.last_name}
                  sx={avatarStyle}
                />
              ) : (
                <Skeleton
                  variant="circular"
                  animation="wave"
                  sx={avatarStyle}
                />
              )}
            </Stack>
          </Grid>
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 12, lg: 8, xl: 8 }}>
          <Typography
            sx={{
              padding: "20px 0 0px 20px",
              textAlign: "justify",
              fontWeight: "bold",
            }}
          >
            {user?.full_name ?? (
              <Skeleton
                variant="text"
                height={20}
                width="40%"
                sx={{ fontWeight: "bold" }}
              />
            )}
          </Typography>

          <Typography
            sx={{ padding: "10px 30px 20px 20px", textAlign: "justify" }}
          >
            {user?.biography ?? (
              <>
                <Skeleton variant="text" width="98%" height={20} />
                <Skeleton variant="text" width="98%" height={20} />
                <Skeleton variant="text" width="98%" height={20} />
                <Skeleton variant="text" width="98%" height={20} />
              </>
            )}
          </Typography>
        </Grid>
      </Grid>
    </>
  );
};

export default ShowAvatar;

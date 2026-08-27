import { Fade } from "react-awesome-reveal";
import { Grid, Skeleton, Typography } from "@mui/material";

const UserInfo = (props) => {
  return (
    <Grid container>
      <Grid size={{ xs: 6, sm: 6, md: 4, lg: 4, xl: 4 }}>
        {props?.title ? (
          <Fade triggerOnce={true}>
            <Typography sx={{ fontWeight: 700 }} color="text.primary">
              {props?.title}
            </Typography>
          </Fade>
        ) : (
          <Fade triggerOnce={true}>
            <Skeleton variant="text" height={20} width="50%" />
          </Fade>
        )}
      </Grid>
      <Grid size={{ xs: 6, sm: 6, md: 8, lg: 8, xl: 8 }}>
        {props?.value ? (
          <Fade direction="up" triggerOnce={true}>
            <Typography
              sx={{
                direction: "ltr",
                unicodeBidi: "plaintext",
                display: "inline-block",
              }}
              color="text.primary"
            >
              {props?.value}
            </Typography>
          </Fade>
        ) : (
          <Fade direction="up" triggerOnce={true}>
            <Skeleton variant="text" height={20} width="50%" />
          </Fade>
        )}
      </Grid>
    </Grid>
  );
};

export default UserInfo;

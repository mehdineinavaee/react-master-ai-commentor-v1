import { Grid, Skeleton, Typography } from "@mui/material";

const ContactInfo = ({ title, value }) => {
  const skeletonStyle = { height: 20, width: "50%" };

  return (
    <Grid container>
      <Grid size={{ xs: 12, sm: 12, md: 12, lg: 3, xl: 3 }}>
        {title ? (
          <Typography sx={{ fontWeight: 700 }}>{title}</Typography>
        ) : (
          <Skeleton variant="text" sx={skeletonStyle} />
        )}
      </Grid>
      <Grid size={{ xs: 12, sm: 12, md: 12, lg: 9, xl: 9 }}>
        {value ? (
          <Typography sx={{ textAlign: "justify" }}>{value}</Typography>
        ) : (
          <>
            <Skeleton variant="text" sx={{ ...skeletonStyle, width: "90%" }} />
            <Skeleton variant="text" sx={{ ...skeletonStyle, width: "85%" }} />
          </>
        )}
      </Grid>
    </Grid>
  );
};

export default ContactInfo;

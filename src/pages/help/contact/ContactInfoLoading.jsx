import { Grid, Skeleton } from "@mui/material";

const ContactInfoLoading = ({
  titleHeight = 20,
  titleWidth = "50%",
  valueHeight = 20,
  valueWidth = "90%",
}) => {
  return (
    <Grid container>
      <Grid size={{ xs: 12, sm: 12, md: 12, lg: 3, xl: 3 }}>
        <Skeleton variant="text" height={titleHeight} width={titleWidth} />
      </Grid>
      <Grid size={{ xs: 12, sm: 12, md: 12, lg: 9, xl: 9 }}>
        <Skeleton variant="text" height={valueHeight} width={valueWidth} />
      </Grid>
    </Grid>
  );
};

export default ContactInfoLoading;

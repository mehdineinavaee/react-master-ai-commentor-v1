import { styled, Tooltip, Fade } from "@mui/material";

const CustomWidthTooltip = styled(({ className, ...props }) => (
  <Tooltip
    transitioncomponent={Fade}
    transitionprops={{ timeout: 1500 }}
    {...props}
    classes={{ popper: className }}
  />
))(({ theme }) => ({
  [`& .MuiTooltip-tooltip`]: {
    maxWidth: 400,
    backgroundColor: theme.palette.success.main,
    color: theme.palette.common.white,
    marginBottom: "3px !important",
  },
}));

export default CustomWidthTooltip;

import { Badge, IconButton, Tooltip, useTheme } from "@mui/material";
import { tokens } from "../../theme";

export default function IconComponent({
  title,
  icon,
  badge = false,
  event,
  cartItems,
  badgeContent = 0
}) {
  const theme = useTheme();
  const mode = theme.palette.mode;

  return (
    <Tooltip
      title={title}
      slotProps={{
        popper: {
          modifiers: [
            {
              name: "offset",
              options: {
                offset: [0, -14],
              },
            },
          ],
        },
      }}
    >
      <IconButton
        sx={{
          color:
            mode === "light"
              ? `${tokens(mode).black} !important`
              : `${tokens(mode).white} !important`,
          "&:hover": {
            backgroundColor: "transparent !important",
          },
        }}
        onClick={event}
      >
        {badge === true ? (
          <Badge color="error" badgeContent={badgeContent}>
            {icon}
          </Badge>
        ) : cartItems ? (
          <Badge badgeContent={cartItems?.length} color="error">
            {icon}
          </Badge>
        ) : (
          icon
        )}
      </IconButton>
    </Tooltip>
  );
}

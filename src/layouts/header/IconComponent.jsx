import { Badge, IconButton, Tooltip } from "@mui/material";

export default function IconComponent({
  title,
  icon,
  badge = false,
  event,
  cartItems,
  badgeContent = 0,
}) {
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
          color: "text.secondary",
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

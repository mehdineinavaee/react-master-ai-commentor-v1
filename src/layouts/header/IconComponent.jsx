import { Badge, IconButton, Tooltip } from "@mui/material";

export default function IconComponent({
  title,
  icon,
  badge = false,
  event,
  cartItems,
  badgeContent = 0,
  badgeColor = "error",
}) {
  return (
    <Tooltip
      title={title}
      slotProps={{
        popper: {
          sx: {
            pointerEvents: "none",
          },
          modifiers: [
            {
              name: "offset",
              options: {
                offset: [0, -10],
              },
            },
          ],
        },
      }}
    >
      <IconButton
        sx={{
          color: "text.secondary",
          padding: "4px",
          "&:hover": {
            backgroundColor: "transparent !important",
          },
        }}
        onClick={event}
      >
        {badge === true ? (
          <Badge color={badgeColor} badgeContent={badgeContent}>
            {icon}
          </Badge>
        ) : cartItems ? (
          <Badge badgeContent={cartItems?.length} color={badgeColor}>
            {icon}
          </Badge>
        ) : (
          icon
        )}
      </IconButton>
    </Tooltip>
  );
}

import * as React from "react";
import PropTypes from "prop-types";

import { Menu } from "@base-ui/react/menu";
import { Menubar as BaseMenubar } from "@base-ui/react/menubar";

import { styled } from "@mui/material/styles";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ListSubheader from "@mui/material/ListSubheader";

import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CheckIcon from "@mui/icons-material/Check";
import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";

/*
 * ============================================================
 * Constants
 * ============================================================
 */

const MENU_MIN_WIDTH = 220;
const MENU_RADIUS = 2;
const MENU_ITEM_RADIUS = 1;
const MENU_POPUP_PADDING_Y = 0.5;
const MAIN_MENU_OFFSET = 4;
const SUBMENU_OFFSET = -4;
const MENU_ITEM_HORIZONTAL_GAP = 4;

/*
 * ============================================================
 * Transitions
 * ============================================================
 */

const MENU_TRANSITION = "color 180ms ease, background-color 180ms ease";

const MENU_ITEM_TRANSITION =
  "color 180ms ease, background-color 180ms ease, transform 180ms ease";

const MENU_ARROW_TRANSITION = "color 180ms ease, transform 180ms ease";

const MENU_POPUP_TRANSITION = "opacity 160ms ease, transform 160ms ease";

/*
 * ============================================================
 * Helpers
 * ============================================================
 */

const getHoverColor = (theme) =>
  theme.interaction?.hover || theme.palette.action.hover;

/*
 * ============================================================
 * Menubar
 * ============================================================
 */

const StyledMenubar = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(0.5),

  minWidth: 0,

  overflow: "visible",

  padding: 0,
  margin: 0,

  backgroundColor: "transparent",

  "& button": {
    fontFamily: "shabnam, sans-serif",
  },

  "&[aria-orientation='vertical']": {
    flexDirection: "column",
    alignItems: "stretch",
    overflow: "visible",
  },
}));

export function Menubar(props) {
  return <BaseMenubar render={<StyledMenubar />} {...props} />;
}

/*
 * ============================================================
 * Menu Root
 * ============================================================
 */

export function MenuRoot(props) {
  return <Menu.Root {...props} />;
}

/*
 * ============================================================
 * Main Menu Trigger
 * ============================================================
 */

const StyledTrigger = styled(Button)(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",

  gap: theme.spacing(0.3),

  minWidth: "auto",
  minHeight: "auto",

  padding: theme.spacing(1, 1.5),
  margin: 0,

  border: "none",

  borderRadius: theme.shape.borderRadius * MENU_RADIUS,

  color: theme.palette.text.primary,

  backgroundColor: "transparent",

  fontFamily: "shabnam, sans-serif",
  fontSize: "0.9rem",
  fontWeight: 500,
  lineHeight: 1.5,

  textTransform: "none",
  letterSpacing: 0,

  whiteSpace: "nowrap",
  flexShrink: 0,

  cursor: "pointer",

  transition: MENU_TRANSITION,

  "&:hover": {
    color: theme.palette.primary.main,
    backgroundColor: getHoverColor(theme),
  },

  "&[data-popup-open]": {
    color: theme.palette.primary.main,
    backgroundColor: getHoverColor(theme),
  },

  "&.Mui-focusVisible": {
    outline: "2px solid",
    outlineColor: theme.palette.secondary.main,
    outlineOffset: "2px",
  },

  "&:focus-visible": {
    outline: "2px solid",
    outlineColor: theme.palette.secondary.main,
    outlineOffset: "2px",
  },

  "& .menu-arrow-closed": {
    display: "inline-flex",
    alignItems: "center",
    opacity: 1,
    transform: "rotate(0deg)",
    transition: MENU_ARROW_TRANSITION,
  },

  "& .menu-arrow-open": {
    display: "none",
    alignItems: "center",
    opacity: 0,
    transform: "rotate(0deg)",
    transition: MENU_ARROW_TRANSITION,
  },

  "&[data-popup-open] .menu-arrow-closed": {
    display: "none",
    opacity: 0,
  },

  "&[data-popup-open] .menu-arrow-open": {
    display: "inline-flex",
    opacity: 1,
  },

  "[aria-orientation='vertical'] &": {
    width: "100%",
    justifyContent: "initial",
  },
}));

export function MenuTrigger(props) {
  return (
    <Menu.Trigger
      render={<StyledTrigger size="small" color="inherit" disableRipple />}
      {...props}
    />
  );
}

/*
 * ============================================================
 * Menu Portal
 * ============================================================
 */

export function MenuPortal(props) {
  return <Menu.Portal {...props} />;
}

/*
 * ============================================================
 * Menu Positioner
 * ============================================================
 */

const StyledPositioner = styled("div")({
  zIndex: 1400,

  margin: 0,
  padding: 0,

  border: 0,

  background: "transparent",

  pointerEvents: "auto",

  "&[data-side='right']": {
    marginLeft: "-4px",
  },

  "&[data-side='left']": {
    marginRight: "-4px",
  },

  "&[data-side='bottom']": {
    marginTop: 0,
  },
});

export function MenuPositioner(props) {
  return <Menu.Positioner render={<StyledPositioner />} {...props} />;
}

/*
 * ============================================================
 * Menu Popup
 * ============================================================
 */

const StyledPopup = styled("div")(({ theme }) => ({
  minWidth: MENU_MIN_WIDTH,

  boxSizing: "border-box",

  padding: theme.spacing(MENU_POPUP_PADDING_Y, 0),

  margin: 0,

  border: `1px solid ${theme.border?.subtle || "rgba(0,0,0,0.08)"}`,

  borderRadius: theme.shape.borderRadius * MENU_RADIUS,

  direction: "ltr",

  color: theme.palette.text.primary,

  background: theme.gradient?.menu || theme.palette.background.paper,

  boxShadow: theme.shadow?.md || theme.shadows[8],

  backdropFilter: "blur(10px)",

  overflow: "visible",

  transformOrigin: "var(--transform-origin)",

  opacity: 1,

  transform: "translateY(0) scale(1)",

  transition: MENU_POPUP_TRANSITION,

  "&[data-starting-style]": {
    opacity: 0,
    transform: "translateY(-4px) scale(0.98)",
  },

  "&[data-ending-style]": {
    opacity: 0,
    transform: "translateY(-4px) scale(0.98)",
  },

  "&[data-side='bottom'][data-starting-style]": {
    opacity: 0,
    transform: "translateY(-4px) scale(0.98)",
  },

  "&[data-side='bottom'][data-ending-style]": {
    opacity: 0,
    transform: "translateY(-4px) scale(0.98)",
  },

  "&[data-side='right'][data-starting-style]": {
    opacity: 0,
    transform: "translateX(-5px) scale(0.98)",
  },

  "&[data-side='right'][data-ending-style]": {
    opacity: 0,
    transform: "translateX(-5px) scale(0.98)",
  },

  "&[data-side='left'][data-starting-style]": {
    opacity: 0,
    transform: "translateX(5px) scale(0.98)",
  },

  "&[data-side='left'][data-ending-style]": {
    opacity: 0,
    transform: "translateX(5px) scale(0.98)",
  },
}));

function MenuPopup(props) {
  const { sx, ...other } = props;

  return <Menu.Popup {...other} render={<StyledPopup sx={sx} />} />;
}

MenuPopup.propTypes = {
  children: PropTypes.node,

  sx: PropTypes.oneOfType([
    PropTypes.arrayOf(
      PropTypes.oneOfType([PropTypes.func, PropTypes.object, PropTypes.bool]),
    ),
    PropTypes.func,
    PropTypes.object,
  ]),
};

export { MenuPopup };

/*
 * ============================================================
 * Shared Menu Item Styles
 * ============================================================
 */

const menuItemStyles = (theme) => ({
  width: `calc(100% - ${MENU_ITEM_HORIZONTAL_GAP * 2}px)`,

  minWidth: 0,

  boxSizing: "border-box",

  display: "flex",

  alignItems: "center",

  gap: theme.spacing(1),

  padding: theme.spacing(0.75, 1.5),

  margin: `0 ${MENU_ITEM_HORIZONTAL_GAP}px`,

  border: 0,

  borderRadius: theme.shape.borderRadius * MENU_ITEM_RADIUS,

  direction: "ltr",

  textAlign: "left",

  color: theme.palette.text.primary,

  backgroundColor: "transparent",

  fontFamily: "shabnam, sans-serif",

  fontSize: "0.875rem",

  fontWeight: 400,

  lineHeight: 1.5,

  whiteSpace: "nowrap",

  cursor: "pointer",

  transition: MENU_ITEM_TRANSITION,

  "&[data-highlighted]": {
    color: theme.palette.primary.main,
    backgroundColor: getHoverColor(theme),
    transform: "translateX(-2px)",
  },

  "&:hover": {
    color: theme.palette.primary.main,
    backgroundColor: getHoverColor(theme),
    transform: "translateX(-2px)",
  },

  "&:not(:hover)": {
    transform: "translateX(0)",
  },

  "&[data-focus-visible]": {
    outline: "2px solid",
    outlineColor: theme.palette.secondary.main,
    outlineOffset: "-2px",
  },

  "&:focus-visible": {
    outline: "2px solid",
    outlineColor: theme.palette.secondary.main,
    outlineOffset: "-2px",
  },

  "&.MuiButtonBase-root": {
    backgroundColor: "transparent",
    transition: MENU_ITEM_TRANSITION,
  },

  "&.MuiButtonBase-root:hover": {
    color: theme.palette.primary.main,
    backgroundColor: getHoverColor(theme),
    transform: "translateX(-2px)",
  },

  "&::before": {
    display: "none",
  },

  "&::after": {
    display: "none",
  },

  "&.Mui-disabled": {
    opacity: 0.5,
    cursor: "default",
    pointerEvents: "none",
  },
});

/*
 * ============================================================
 * Menu Item
 * ============================================================
 */

const StyledMenuItem = styled(ListItemButton)(({ theme }) =>
  menuItemStyles(theme),
);

function MenuItem(props) {
  const { sx, icon, hint, children, secondary, ...other } = props;

  return (
    <Menu.Item
      render={<StyledMenuItem dense disableRipple sx={sx} />}
      {...other}
    >
      {icon && (
        <ListItemIcon
          sx={{
            minWidth: 32,
            margin: 0,
            padding: 0,
            color: "inherit",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexShrink: 0,
          }}
        >
          {icon}
        </ListItemIcon>
      )}

      <Box
        component="span"
        sx={{
          flex: 1,
          minWidth: 0,
          direction: "rtl",
          textAlign: "left",
          fontFamily: "shabnam, sans-serif",
          fontSize: "0.875rem",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {children}
      </Box>

      {secondary && (
        <Typography
          component="span"
          sx={{
            flexShrink: 0,
            color: "text.secondary",
            fontFamily: "shabnam, sans-serif",
            fontSize: "0.75rem",
            direction: "rtl",
          }}
        >
          {secondary}
        </Typography>
      )}

      {hint && (
        <Typography
          component="span"
          sx={{
            flexShrink: 0,
            color: "text.secondary",
            fontFamily: "shabnam, sans-serif",
            fontSize: "0.75rem",
            direction: "rtl",
          }}
        >
          {hint}
        </Typography>
      )}
    </Menu.Item>
  );
}

MenuItem.propTypes = {
  children: PropTypes.node,
  hint: PropTypes.node,
  icon: PropTypes.node,
  secondary: PropTypes.node,

  sx: PropTypes.oneOfType([
    PropTypes.arrayOf(
      PropTypes.oneOfType([PropTypes.func, PropTypes.object, PropTypes.bool]),
    ),
    PropTypes.func,
    PropTypes.object,
  ]),
};

export { MenuItem };

/*
 * ============================================================
 * Mobile Menu Item
 *
 * این کامپوننت برای Drawer موبایل است.
 * ظاهر و Style از همان MenuItem معماری جدید می‌آید،
 * ولی Collapse به‌صورت کنترل‌شده انجام می‌شود.
 * ============================================================
 */

const StyledMobileMenuItem = styled(ListItemButton)(({ theme }) => ({
  ...menuItemStyles(theme),

  width: "100%",

  margin: 0,

  minHeight: 36,

  padding: theme.spacing(0.4, 1),

  borderRadius: theme.shape.borderRadius * MENU_ITEM_RADIUS,

  "&.Mui-selected": {
    color: theme.palette.primary.main,
    backgroundColor: getHoverColor(theme),
  },

  "&.Mui-selected:hover": {
    color: theme.palette.primary.main,
    backgroundColor: getHoverColor(theme),
  },
}));

export function MobileMenuItem(props) {
  const {
    icon,
    children,
    level = 0,
    selected = false,
    open = false,
    hasChildren = false,
    endIcon,
    ...other
  } = props;

  return (
    <StyledMobileMenuItem
      dense
      disableRipple
      selected={selected}
      {...other}
      sx={{
        pl: 1.5 + level * 1.5,
        pr: 1,

        "& .MuiListItemText-primary": {
          fontSize: level > 0 ? "0.78rem" : "0.82rem",
          lineHeight: 1.4,
          color: level > 0 ? "text.secondary" : "text.primary",
        },

        "& .MuiListItemIcon-root": {
          minWidth: 34,

          "& svg": {
            fontSize: level > 0 ? "1rem" : "1.1rem",
          },
        },

        ...(hasChildren &&
          open && {
            backgroundColor: "action.selected",
          }),
      }}
    >
      {icon && (
        <ListItemIcon
          sx={{
            minWidth: 34,
            color: "inherit",
          }}
        >
          {icon}
        </ListItemIcon>
      )}

      <Box
        component="span"
        sx={{
          flex: 1,
          minWidth: 0,
          direction: "rtl",
          textAlign: "left",
          fontFamily: "shabnam, sans-serif",
          fontSize: level > 0 ? "0.78rem" : "0.82rem",
          lineHeight: 1.4,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {children}
      </Box>

      {hasChildren && endIcon}
    </StyledMobileMenuItem>
  );
}

MobileMenuItem.propTypes = {
  children: PropTypes.node,
  endIcon: PropTypes.node,
  hasChildren: PropTypes.bool,
  icon: PropTypes.node,
  level: PropTypes.number,
  open: PropTypes.bool,
  selected: PropTypes.bool,
};

/*
 * ============================================================
 * Submenu Root
 * ============================================================
 */

export function MenuSubmenuRoot(props) {
  return <Menu.SubmenuRoot {...props} />;
}

/*
 * ============================================================
 * Submenu Trigger
 * ============================================================
 */

const StyledSubmenuTrigger = styled(ListItemButton)(({ theme }) => ({
  ...menuItemStyles(theme),

  position: "relative",

  "&[data-popup-open]": {
    color: theme.palette.primary.main,
    backgroundColor: getHoverColor(theme),
    transform: "translateX(-2px)",
  },

  "&[data-highlighted]": {
    color: theme.palette.primary.main,
    backgroundColor: getHoverColor(theme),
    transform: "translateX(-2px)",
  },

  "&:hover": {
    color: theme.palette.primary.main,
    backgroundColor: getHoverColor(theme),
    transform: "translateX(-2px)",
  },

  "&:not(:hover):not([data-popup-open])": {
    transform: "translateX(0)",
  },

  transition: MENU_ITEM_TRANSITION,
}));

const StyledSubmenuText = styled(Box)({
  flex: 1,

  minWidth: 0,

  direction: "rtl",

  textAlign: "left",

  fontFamily: "shabnam, sans-serif",

  fontSize: "0.875rem",

  whiteSpace: "nowrap",

  overflow: "hidden",

  textOverflow: "ellipsis",
});

const StyledSubmenuArrow = styled(ChevronRightIcon)({
  flexShrink: 0,

  marginLeft: "auto",

  fontSize: 18,

  color: "inherit",

  transform: "rotate(180deg)",

  transition: MENU_ARROW_TRANSITION,
});

function MenuSubmenuTrigger(props) {
  const { sx, icon, hint, children, ...other } = props;

  return (
    <Menu.SubmenuTrigger
      render={<StyledSubmenuTrigger dense disableRipple sx={sx} />}
      {...other}
    >
      {icon && (
        <ListItemIcon
          sx={{
            minWidth: 32,
            margin: 0,
            padding: 0,
            color: "inherit",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexShrink: 0,
          }}
        >
          {icon}
        </ListItemIcon>
      )}

      <StyledSubmenuText>{children}</StyledSubmenuText>

      {hint && (
        <Typography
          component="span"
          sx={{
            flexShrink: 0,
            color: "text.secondary",
            fontFamily: "shabnam, sans-serif",
            fontSize: "0.75rem",
            direction: "rtl",
          }}
        >
          {hint}
        </Typography>
      )}

      <StyledSubmenuArrow />
    </Menu.SubmenuTrigger>
  );
}

MenuSubmenuTrigger.propTypes = {
  children: PropTypes.node,
  hint: PropTypes.node,
  icon: PropTypes.node,

  sx: PropTypes.oneOfType([
    PropTypes.arrayOf(
      PropTypes.oneOfType([PropTypes.func, PropTypes.object, PropTypes.bool]),
    ),
    PropTypes.func,
    PropTypes.object,
  ]),
};

export { MenuSubmenuTrigger };

/*
 * ============================================================
 * Separator
 * ============================================================
 */

function MenuSeparator(props) {
  const { sx, ...other } = props;

  return (
    <Menu.Separator
      render={
        <Divider
          sx={[
            {
              my: 0.5,
            },
            ...(Array.isArray(sx) ? sx : [sx]),
          ]}
        />
      }
      {...other}
    />
  );
}

MenuSeparator.propTypes = {
  sx: PropTypes.oneOfType([
    PropTypes.arrayOf(
      PropTypes.oneOfType([PropTypes.func, PropTypes.object, PropTypes.bool]),
    ),
    PropTypes.func,
    PropTypes.object,
  ]),
};

export { MenuSeparator };

/*
 * ============================================================
 * Checkbox
 * ============================================================
 */

function MenuCheckboxItem(props) {
  const { hint, children, ...other } = props;

  return (
    <Menu.CheckboxItem
      render={<StyledMenuItem dense disableRipple />}
      {...other}
    >
      <ListItemIcon
        sx={{
          minWidth: 32,
          margin: 0,
        }}
      >
        <Menu.CheckboxItemIndicator render={<CheckIcon fontSize="small" />} />
      </ListItemIcon>

      <Box
        component="span"
        sx={{
          flex: 1,
          direction: "rtl",
          textAlign: "left",
          fontFamily: "shabnam, sans-serif",
          fontSize: "0.875rem",
        }}
      >
        {children}
      </Box>

      {hint && (
        <Typography
          component="span"
          sx={{
            flexShrink: 0,
            color: "text.secondary",
            fontFamily: "shabnam, sans-serif",
            fontSize: "0.75rem",
          }}
        >
          {hint}
        </Typography>
      )}
    </Menu.CheckboxItem>
  );
}

MenuCheckboxItem.propTypes = {
  children: PropTypes.node,
  hint: PropTypes.node,
};

export { MenuCheckboxItem };

/*
 * ============================================================
 * Radio
 * ============================================================
 */

export function MenuRadioGroup(props) {
  return <Menu.RadioGroup {...props} />;
}

function MenuRadioItem(props) {
  const { hint, children, ...other } = props;

  return (
    <Menu.RadioItem render={<StyledMenuItem dense disableRipple />} {...other}>
      <ListItemIcon
        sx={{
          minWidth: 32,
          position: "relative",
          margin: 0,
        }}
      >
        <RadioButtonUncheckedIcon fontSize="small" />

        <Menu.RadioItemIndicator
          render={
            <RadioButtonCheckedIcon
              fontSize="small"
              sx={{
                position: "absolute",
                right: 0,
              }}
            />
          }
        />
      </ListItemIcon>

      <Box
        component="span"
        sx={{
          flex: 1,
          direction: "rtl",
          textAlign: "left",
          fontFamily: "shabnam, sans-serif",
          fontSize: "0.875rem",
        }}
      >
        {children}
      </Box>

      {hint && (
        <Typography
          component="span"
          sx={{
            flexShrink: 0,
            color: "text.secondary",
            fontFamily: "shabnam, sans-serif",
            fontSize: "0.75rem",
          }}
        >
          {hint}
        </Typography>
      )}
    </Menu.RadioItem>
  );
}

MenuRadioItem.propTypes = {
  children: PropTypes.node,
  hint: PropTypes.node,
};

export { MenuRadioItem };

/*
 * ============================================================
 * Group
 * ============================================================
 */

export function MenuGroup(props) {
  return (
    <Menu.Group
      render={
        <Box
          sx={{
            position: "relative",
          }}
        />
      }
      {...props}
    />
  );
}

/*
 * ============================================================
 * Group Label
 * ============================================================
 */

const StyledSubheader = styled(ListSubheader)(({ theme }) => ({
  position: "initial",

  paddingBlock: theme.spacing(1),

  paddingInline: theme.spacing(1.5),

  backgroundColor: "transparent",

  ...theme.typography.overline,

  lineHeight: 1.5,

  textAlign: "right",

  direction: "rtl",
}));

function MenuGroupLabel(props) {
  const { sx, ...other } = props;

  return (
    <Menu.GroupLabel
      render={<StyledSubheader component="div" sx={sx} />}
      {...other}
    />
  );
}

MenuGroupLabel.propTypes = {
  sx: PropTypes.oneOfType([
    PropTypes.arrayOf(
      PropTypes.oneOfType([PropTypes.func, PropTypes.object, PropTypes.bool]),
    ),
    PropTypes.func,
    PropTypes.object,
  ]),
};

export { MenuGroupLabel };

/*
 * ============================================================
 * Exports
 * ============================================================
 */

export { MENU_MIN_WIDTH, MAIN_MENU_OFFSET, SUBMENU_OFFSET };

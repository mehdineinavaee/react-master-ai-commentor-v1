import * as React from "react";

import KeyboardArrowDownOutlinedIcon from "@mui/icons-material/KeyboardArrowDownOutlined";
import KeyboardArrowUpOutlinedIcon from "@mui/icons-material/KeyboardArrowUpOutlined";

import AuthContext from "../../context/AuthContext";
import MenuContext from "../../context/MenuContext";

import {
  Menubar,
  MenuRoot,
  MenuTrigger,
  MenuPortal,
  MenuPositioner,
  MenuPopup,
  MenuItem,
  MenuSubmenuRoot,
  MenuSubmenuTrigger,
} from "../components/Menubar";

function RecursiveMenuItem({ item, navigate }) {
  const hasChildren =
    Array.isArray(item.children) && item.children.length > 0;

  if (!hasChildren) {
    return (
      <MenuItem
        icon={item.icon}
        onClick={() => {
          if (item.path) navigate(item.path);
        }}
      >
        {item.title}
      </MenuItem>
    );
  }

  return (
    <MenuSubmenuRoot openOnHover>
      <MenuSubmenuTrigger icon={item.icon}>
        {item.title}
      </MenuSubmenuTrigger>

      <MenuPortal>
        <MenuPositioner side="left" sideOffset={4} align="start">
          <MenuPopup sx={{ minWidth: 220 }}>
            {item.children.map((child, index) => (
              <RecursiveMenuItem
                key={`${child.id ?? child.title}-${index}`}
                item={child}
                navigate={navigate}
              />
            ))}
          </MenuPopup>
        </MenuPositioner>
      </MenuPortal>
    </MenuSubmenuRoot>
  );
}

function getDesktopItems(items, isAuthenticated) {
  if (isAuthenticated) return items;

  return items.flatMap((item) => {
    const isHelpGroup =
      item.id === "help" ||
      item.id === "site-information" ||
      ["help", "راهنما", "اطلاعات سایت"].includes(
        item.title?.trim().toLowerCase()
      );

    if (isHelpGroup && item.children?.length) {
      return item.children;
    }

    return [item];
  });
}

export default function DesktopMenu({ navigate }) {
  const { pages = [] } = React.useContext(MenuContext);
  const { user } = React.useContext(AuthContext);

  const isAuthenticated = Boolean(user);

  const items = React.useMemo(
    () => getDesktopItems(pages, isAuthenticated),
    [pages, isAuthenticated]
  );

  const handleNavigate = React.useCallback(
    (path) => {
      if (path) navigate(path);
    },
    [navigate]
  );

  if (!items.length) return null;

  return (
    <Menubar>
      {items.map((item, index) => {
        const hasChildren =
          Array.isArray(item.children) && item.children.length > 0;

        const key = `${item.id ?? item.title}-${index}`;

        if (!hasChildren) {
          return (
            <MenuRoot key={key}>
              <MenuTrigger onClick={() => handleNavigate(item.path)}>
                {item.title}
              </MenuTrigger>
            </MenuRoot>
          );
        }

        return (
          <MenuRoot key={key} openOnHover>
            <MenuTrigger>
              {item.title}
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  marginRight: 2,
                }}
              >
                <KeyboardArrowDownOutlinedIcon
                  className="menu-arrow-closed"
                  sx={{ fontSize: 19 }}
                />
                <KeyboardArrowUpOutlinedIcon
                  className="menu-arrow-open"
                  sx={{ fontSize: 19 }}
                />
              </span>
            </MenuTrigger>

            <MenuPortal>
              <MenuPositioner
                side="bottom"
                sideOffset={4}
                align="start"
                alignOffset={-2}
              >
                <MenuPopup>
                  {item.children.map((child, childIndex) => (
                    <RecursiveMenuItem
                      key={`${child.id ?? child.title}-${childIndex}`}
                      item={child}
                      navigate={handleNavigate}
                    />
                  ))}
                </MenuPopup>
              </MenuPositioner>
            </MenuPortal>
          </MenuRoot>
        );
      })}
    </Menubar>
  );
}

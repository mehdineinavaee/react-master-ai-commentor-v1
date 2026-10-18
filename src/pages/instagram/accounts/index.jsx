import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Button,
  Divider,
  Grid,
  Menu,
  MenuItem,
  Switch,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import {
  Instagram,
  AddRounded,
  VisibilityOutlined,
  SettingsOutlined,
  PowerSettingsNewRounded,
  DeleteOutlineRounded,
  SmartToyRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

import InstagramAccountCard from "./components/InstagramAccountCard";
import useServices from "../../../utils/useServices";

const InstagramAccounts = () => {
  const navigate = useNavigate();
  const { getMethod, patchMethod, deleteMethod } = useServices();

  const [accounts, setAccounts] = useState([]);
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [autoReplyLoading, setAutoReplyLoading] = useState(false);

  // ==================================================
  // Load Accounts
  // ==================================================

  useEffect(() => {
    const loadAccounts = async () => {
      try {
        const response = await getMethod("/instagram/accounts");

        setAccounts(response.data?.data?.data ?? []);
      } catch (error) {
        console.error("Error loading Instagram accounts:", error);
      }
    };

    loadAccounts();
  }, [getMethod]);

  // ==================================================
  // Menu
  // ==================================================

  const handleMenuOpen = (event, account) => {
    setMenuAnchor(event.currentTarget);
    setSelectedAccount(account);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
    setSelectedAccount(null);
  };

  // ==================================================
  // View
  // ==================================================

  const handleViewAccount = () => {
    handleMenuClose();
    navigate("/instagram/accounts");
  };

  // ==================================================
  // Settings
  // ==================================================

  const handleSettings = () => {
    handleMenuClose();
    navigate("/settings/instagram");
  };

  // ==================================================
  // Auto Reply
  // ==================================================

  const handleToggleAutoReply = async () => {
    if (!selectedAccount || autoReplyLoading) return;

    const previousValue = Boolean(selectedAccount.auto_reply);
    const newValue = !previousValue;

    // Optimistic UI
    setAccounts((current) =>
      current.map((account) =>
        account.id === selectedAccount.id
          ? {
              ...account,
              auto_reply: newValue,
            }
          : account,
      ),
    );

    setSelectedAccount((current) =>
      current
        ? {
            ...current,
            auto_reply: newValue,
          }
        : current,
    );

    setAutoReplyLoading(true);

    try {
      await patchMethod(
        `/instagram/accounts/${selectedAccount.id}/auto-reply`,
        {
          auto_reply: newValue,
        },
      );
    } catch (error) {
      console.error("Error updating Auto Reply:", error);

      // Rollback
      setAccounts((current) =>
        current.map((account) =>
          account.id === selectedAccount.id
            ? {
                ...account,
                auto_reply: previousValue,
              }
            : account,
        ),
      );

      setSelectedAccount((current) =>
        current
          ? {
              ...current,
              auto_reply: previousValue,
            }
          : current,
      );
    } finally {
      setAutoReplyLoading(false);
    }
  };

  // ==================================================
  // Account Toggle
  // ==================================================

  const handleToggleAccount = () => {
    if (!selectedAccount) return;

    console.log("Toggle Instagram account:", selectedAccount.username);

    handleMenuClose();
  };

  // ==================================================
  // Delete
  // ==================================================

  const handleDeleteAccount = async () => {
    if (!selectedAccount) return;

    const accountId = selectedAccount.id;

    handleMenuClose();

    try {
      await deleteMethod("/instagram/accounts", accountId);

      setAccounts((current) =>
        current.filter((account) => account.id !== accountId),
      );
    } catch (error) {
      console.error("Error deleting Instagram account:", error);
    }
  };

  const isAutoReplyEnabled = Boolean(selectedAccount?.auto_reply);

  // ==================================================
  // Render
  // ==================================================

  return (
    <Box>
      <PageHeader
        title="اکانت‌های اینستاگرام"
        description="مدیریت اکانت‌های متصل به سیستم"
        icon={Instagram}
        action={
          <Button
            variant="contained"
            startIcon={<AddRounded />}
            onClick={() => navigate("/instagram/accounts/add")}
            sx={{
              borderRadius: 2.5,
              px: 2,
              py: 1,
              fontWeight: 600,
              boxShadow: "none",
            }}
          >
            افزودن اکانت
          </Button>
        }
      />

      <Grid container spacing={2.5}>
        {accounts.map((account) => (
          <Grid
            key={account.id}
            size={{
              xs: 12,
              sm: 6,
              lg: 4,
            }}
          >
            <InstagramAccountCard
              account={account}
              onMenuOpen={handleMenuOpen}
            />
          </Grid>
        ))}
      </Grid>

      <Menu
        id="instagram-account-menu"
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={handleMenuClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
      >
        <MenuItem onClick={handleViewAccount}>
          <ListItemIcon>
            <VisibilityOutlined fontSize="small" />
          </ListItemIcon>

          <ListItemText primary="مشاهده اکانت" />
        </MenuItem>

        <MenuItem onClick={handleSettings}>
          <ListItemIcon>
            <SettingsOutlined fontSize="small" />
          </ListItemIcon>

          <ListItemText primary="تنظیمات اینستاگرام" />
        </MenuItem>

        <Divider />

        <MenuItem onClick={handleToggleAutoReply}>
          <ListItemIcon>
            <SmartToyRounded fontSize="small" />
          </ListItemIcon>

          <ListItemText
            primary="پاسخ خودکار AI"
            secondary={isAutoReplyEnabled ? "فعال" : "غیرفعال"}
          />

          <Switch
            edge="end"
            size="small"
            checked={isAutoReplyEnabled}
            disabled={autoReplyLoading}
            onChange={handleToggleAutoReply}
            onClick={(event) => event.stopPropagation()}
          />
        </MenuItem>

        <Divider />

        <MenuItem onClick={handleToggleAccount}>
          <ListItemIcon>
            <PowerSettingsNewRounded fontSize="small" />
          </ListItemIcon>

          <ListItemText
            primary={
              selectedAccount?.status === "فعال" ? "غیرفعال کردن" : "فعال کردن"
            }
          />
        </MenuItem>

        <MenuItem
          onClick={handleDeleteAccount}
          sx={{
            color: "error.main",
            "&:hover": {
              color: "error.main",
              backgroundColor: "error.lighter",
            },
            "& .MuiSvgIcon-root": {
              color: "error.main",
            },
          }}
        >
          <ListItemIcon>
            <DeleteOutlineRounded fontSize="small" />
          </ListItemIcon>

          <ListItemText primary="حذف اکانت" />
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default InstagramAccounts;

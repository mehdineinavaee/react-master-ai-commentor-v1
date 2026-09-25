import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Box, Button, Divider, Grid, Menu, MenuItem } from "@mui/material";

import {
  Instagram,
  AddRounded,
  VisibilityOutlined,
  SettingsOutlined,
  PowerSettingsNewRounded,
  DeleteOutlineRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

import InstagramAccountCard from "./components/InstagramAccountCard";
import { accounts } from "./data/instagramAccountsData";

const InstagramAccounts = () => {
  const navigate = useNavigate();

  const [menuAnchor, setMenuAnchor] = useState(null);
  const [selectedAccount, setSelectedAccount] = useState(null);

  const handleMenuOpen = (event, account) => {
    setMenuAnchor(event.currentTarget);
    setSelectedAccount(account);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
    setSelectedAccount(null);
  };

  const handleViewAccount = () => {
    handleMenuClose();
    navigate("/instagram/accounts");
  };

  const handleSettings = () => {
    handleMenuClose();
    navigate("/settings/instagram");
  };

  const handleToggleAccount = () => {
    if (!selectedAccount) return;

    console.log("Toggle Instagram account:", selectedAccount.username);

    handleMenuClose();
  };

  const handleDeleteAccount = () => {
    if (!selectedAccount) return;

    console.log("Delete Instagram account:", selectedAccount.username);

    handleMenuClose();
  };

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
            key={account.username}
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
          <VisibilityOutlined fontSize="small" sx={{ mr: 1.25 }} />
          مشاهده اکانت
        </MenuItem>

        <MenuItem onClick={handleSettings}>
          <SettingsOutlined fontSize="small" sx={{ mr: 1.25 }} />
          تنظیمات اینستاگرام
        </MenuItem>

        <Divider />

        <MenuItem onClick={handleToggleAccount}>
          <PowerSettingsNewRounded fontSize="small" sx={{ mr: 1.25 }} />

          {selectedAccount?.status === "فعال" ? "غیرفعال کردن" : "فعال کردن"}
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
          <DeleteOutlineRounded fontSize="small" sx={{ mr: 1.25 }} />
          حذف اکانت
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default InstagramAccounts;

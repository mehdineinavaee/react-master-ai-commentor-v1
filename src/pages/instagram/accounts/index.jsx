import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Typography,
  Avatar,
  Chip,
  IconButton,
  Divider,
  Menu,
  MenuItem,
} from "@mui/material";

import {
  Instagram,
  AddRounded,
  MoreVertRounded,
  VisibilityOutlined,
  SettingsOutlined,
  PowerSettingsNewRounded,
  DeleteOutlineRounded,
} from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

const accounts = [
  {
    username: "@my_business",
    name: "My Business",
    status: "فعال",
  },
  {
    username: "@my_shop",
    name: "My Shop",
    status: "فعال",
  },
  {
    username: "@my_brand",
    name: "My Brand",
    status: "غیرفعال",
  },
];

const InstagramAccounts = () => {
  const navigate = useNavigate();

  // ============================================================
  // Menu State
  // ============================================================

  const [menuAnchor, setMenuAnchor] = useState(null);
  const [selectedAccount, setSelectedAccount] = useState(null);

  // ============================================================
  // Menu Handlers
  // ============================================================

  const handleMenuOpen = (event, account) => {
    setMenuAnchor(event.currentTarget);
    setSelectedAccount(account);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
    setSelectedAccount(null);
  };

  // ============================================================
  // Navigation
  // ============================================================

  const handleViewAccount = () => {
    handleMenuClose();
    navigate("/instagram/accounts");
  };

  const handleSettings = () => {
    handleMenuClose();
    navigate("/settings/instagram");
  };

  // ============================================================
  // Account Actions
  // ============================================================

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

  // ============================================================
  // Render
  // ============================================================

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
        {accounts.map((account) => {
          const isActive = account.status === "فعال";

          return (
            <Grid key={account.username} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Card
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  border: "1px solid",
                  borderColor: "divider",
                  boxShadow: "none",
                  transition: "all 0.2s ease",
                  overflow: "hidden",

                  "&:hover": {
                    borderColor: "primary.main",
                    boxShadow: 3,
                    transform: "translateY(-2px)",
                  },
                }}
              >
                <CardContent sx={{ p: 2.5 }}>
                  {/* ==================================================
                      Header
                  ================================================== */}

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 56,
                        height: 56,
                        flexShrink: 0,
                        background:
                          "linear-gradient(135deg, #833AB4, #E1306C, #F77737)",
                      }}
                    >
                      <Instagram sx={{ fontSize: 28 }} />
                    </Avatar>

                    <Box
                      sx={{
                        flex: 1,
                        minWidth: 0,
                      }}
                    >
                      <Typography variant="subtitle1" fontWeight={700} noWrap>
                        {account.name}
                      </Typography>

                      <Typography
                        dir="ltr"
                        variant="body2"
                        color="text.secondary"
                        noWrap
                        sx={{ textAlign: "left" }}
                      >
                        {account.username}
                      </Typography>
                    </Box>

                    {/* ==================================================
                        Three Dots
                    ================================================== */}

                    <IconButton
                      size="small"
                      onClick={(event) => handleMenuOpen(event, account)}
                      aria-label={`منوی ${account.username}`}
                      aria-controls={
                        Boolean(menuAnchor)
                          ? "instagram-account-menu"
                          : undefined
                      }
                      aria-haspopup="true"
                      aria-expanded={Boolean(menuAnchor) ? "true" : undefined}
                      sx={{
                        color: "text.secondary",
                        flexShrink: 0,
                      }}
                    >
                      <MoreVertRounded />
                    </IconButton>
                  </Box>

                  <Divider sx={{ my: 2.5 }} />

                  {/* ==================================================
                      Footer
                  ================================================== */}

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      وضعیت اتصال
                    </Typography>

                    <Chip
                      label={account.status}
                      size="small"
                      color={isActive ? "success" : "default"}
                      variant={isActive ? "filled" : "outlined"}
                      sx={{
                        fontWeight: 600,
                        borderRadius: 1.5,
                      }}
                    />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* ============================================================
          Account Menu
      ============================================================ */}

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

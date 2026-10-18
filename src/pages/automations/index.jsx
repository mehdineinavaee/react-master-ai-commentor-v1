import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Box, Button, CircularProgress, Divider, Grid, Menu, MenuItem } from "@mui/material";

import {
  AutoAwesomeRounded,
  AddRounded,
  VisibilityOutlined,
  EditOutlined,
  PowerSettingsNewRounded,
  DeleteOutlineRounded,
  ChatRounded,
  MessageRounded,
  AlternateEmailRounded,
  KeyRounded,
  RuleRounded,
  AutoStoriesRounded,
} from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";

import AutomationsContext from "../../context/AutomationsContext";
import { useSnackbarContext } from "../../context/SnackbarContext";

import AutomationCard from "./components/AutomationCard";

const typeConfig = {
  comment: {
    label: "کامنت",
    icon: ChatRounded,
  },
  direct: {
    label: "دایرکت",
    icon: MessageRounded,
  },
  mention: {
    label: "منشن",
    icon: AlternateEmailRounded,
  },
  keyword: {
    label: "کلمه کلیدی",
    icon: KeyRounded,
  },
  story: {
    label: "استوری",
    icon: AutoStoriesRounded,
  },
  rule: {
    label: "قانون",
    icon: RuleRounded,
  },
};

const Automations = () => {
  const navigate = useNavigate();

  const {
    automations,
    getAutomations,
    toggleAutomation,
    deleteAutomation,
  } = useContext(AutomationsContext);

  const { handleOpenSnackbar } = useSnackbarContext();

  const [menuAnchor, setMenuAnchor] = useState(null);
  const [selectedAutomation, setSelectedAutomation] = useState(null);

  useEffect(() => {
    getAutomations();
  }, [getAutomations]);

  const handleMenuOpen = (event, automation) => {
    setMenuAnchor(event.currentTarget);
    setSelectedAutomation(automation);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
    setSelectedAutomation(null);
  };

  const handleView = () => {
    handleMenuClose();
    navigate("/automations");
  };

  const handleEdit = () => {
    handleMenuClose();
    navigate("/automations/create", {
      state: { automationId: selectedAutomation?.id },
    });
  };

  const handleToggle = async () => {
    const automation = selectedAutomation;

    handleMenuClose();

    if (!automation) return;

    try {
      const response = await toggleAutomation(automation.id);

      if (response?.status >= 200 && response?.status <= 206) {
        handleOpenSnackbar({
          message:
            response?.data?.message ?? "وضعیت اتوماسیون تغییر کرد.",
        });
      }
    } catch (ex) {
      handleOpenSnackbar({
        severity: "error",
        message: "تغییر وضعیت اتوماسیون با خطا مواجه شد.",
      });
    }
  };

  const handleDelete = async () => {
    const automation = selectedAutomation;

    handleMenuClose();

    if (!automation) return;

    try {
      const response = await deleteAutomation(automation.id);

      if (response?.status >= 200 && response?.status <= 206) {
        handleOpenSnackbar({
          message: response?.data?.message ?? "اتوماسیون حذف شد.",
        });
      }
    } catch (ex) {
      handleOpenSnackbar({
        severity: "error",
        message: "حذف اتوماسیون با خطا مواجه شد.",
      });
    }
  };

  const handleCreate = () => {
    navigate("/automations/create");
  };

  const cards = automations.data.map((automation) => {
    const config = typeConfig[automation.type] ?? {
      label: automation.type,
      icon: AutoAwesomeRounded,
    };

    return {
      ...automation,
      active: automation.is_active,
      type: config.label,
      icon: config.icon,
    };
  });

  return (
    <Box>
      <PageHeader
        title="اتوماسیون‌ها"
        description="مدیریت و اجرای خودکار فعالیت‌های اینستاگرام"
        icon={AutoAwesomeRounded}
        action={
          <Button
            variant="contained"
            startIcon={<AddRounded />}
            onClick={handleCreate}
            sx={{
              borderRadius: 2.5,
              px: 2,
              py: 1,
              fontWeight: 600,
              boxShadow: "none",
              "&:hover": {
                boxShadow: "none",
              },
            }}
          >
            ایجاد اتوماسیون
          </Button>
        }
      />

      {automations.loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            py: 8,
          }}
        >
          <CircularProgress />
        </Box>
      ) : (
        <Grid container spacing={2.5}>
          {cards.map((automation) => (
            <Grid
              key={automation.id}
              size={{
                xs: 12,
                sm: 6,
                lg: 4,
              }}
            >
              <AutomationCard
                automation={automation}
                onMenuOpen={handleMenuOpen}
              />
            </Grid>
          ))}
        </Grid>
      )}

      {/* Three Dot Menu */}
      <Menu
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
        <MenuItem onClick={handleView}>
          <VisibilityOutlined fontSize="small" sx={{ mr: 1.25 }} />
          مشاهده اتوماسیون
        </MenuItem>

        <MenuItem onClick={handleEdit}>
          <EditOutlined fontSize="small" sx={{ mr: 1.25 }} />
          ویرایش اتوماسیون
        </MenuItem>

        <Divider />

        <MenuItem onClick={handleToggle}>
          <PowerSettingsNewRounded fontSize="small" sx={{ mr: 1.25 }} />

          {selectedAutomation?.active ? "غیرفعال کردن" : "فعال کردن"}
        </MenuItem>

        <MenuItem
          onClick={handleDelete}
          sx={{
            color: "error.main",
            "& .MuiListItemIcon-root": {
              color: "error.main",
            },
          }}
        >
          <DeleteOutlineRounded fontSize="small" sx={{ mr: 1.25 }} />
          حذف اتوماسیون
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default Automations;

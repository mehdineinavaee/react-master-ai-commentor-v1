import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Box, Button, Divider, Grid, Menu, MenuItem } from "@mui/material";

import {
  AutoAwesomeRounded,
  AddRounded,
  VisibilityOutlined,
  EditOutlined,
  PowerSettingsNewRounded,
  DeleteOutlineRounded,
} from "@mui/icons-material";

import PageHeader from "../../components/PageHeader";

import AutomationCard from "./components/AutomationCard";
import { automations } from "./data/automationsData";

const Automations = () => {
  const navigate = useNavigate();

  const [menuAnchor, setMenuAnchor] = useState(null);
  const [selectedAutomation, setSelectedAutomation] = useState(null);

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
    navigate("/automations/create");
  };

  const handleToggle = () => {
    if (!selectedAutomation) return;

    console.log(
      selectedAutomation.active
        ? "غیرفعال کردن اتوماسیون"
        : "فعال کردن اتوماسیون",
      selectedAutomation,
    );

    handleMenuClose();
  };

  const handleDelete = () => {
    if (!selectedAutomation) return;

    console.log("حذف اتوماسیون", selectedAutomation);

    handleMenuClose();
  };

  const handleCreate = () => {
    navigate("/automations/create");
  };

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

      <Grid container spacing={2.5}>
        {automations.map((automation) => (
          <Grid
            key={automation.title}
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

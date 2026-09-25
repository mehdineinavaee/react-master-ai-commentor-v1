import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Card,
  CardContent,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Typography,
} from "@mui/material";

import {
  AddOutlined,
  AssessmentOutlined,
  BoltOutlined,
  MoreVertOutlined,
} from "@mui/icons-material";

const AutomationActivity = () => {
  const navigate = useNavigate();
  const [menuAnchor, setMenuAnchor] = useState(null);

  const handleNavigate = (path) => {
    setMenuAnchor(null);
    navigate(path);
  };

  const values = [35, 52, 44, 68, 58, 82, 74];

  const days = [
    "شنبه",
    "یکشنبه",
    "دوشنبه",
    "سه‌شنبه",
    "چهارشنبه",
    "پنجشنبه",
    "جمعه",
  ];

  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Stack
          direction="row"
          sx={{
            mb: 2.5,
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box>
            <Typography variant="h6" fontWeight={700}>
              فعالیت اتوماسیون‌ها
            </Typography>

            <Typography variant="caption" color="text.secondary">
              عملکرد ۷ روز اخیر
            </Typography>
          </Box>

          <IconButton
            size="small"
            onClick={(event) => setMenuAnchor(event.currentTarget)}
            aria-label="منوی فعالیت اتوماسیون‌ها"
          >
            <MoreVertOutlined fontSize="small" />
          </IconButton>

          <Menu
            anchorEl={menuAnchor}
            open={Boolean(menuAnchor)}
            onClose={() => setMenuAnchor(null)}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "left",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "left",
            }}
          >
            <MenuItem onClick={() => handleNavigate("/automations")}>
              <BoltOutlined fontSize="small" sx={{ mr: 1.25 }} />
              مشاهده اتوماسیون‌ها
            </MenuItem>

            <MenuItem onClick={() => handleNavigate("/automations/create")}>
              <AddOutlined fontSize="small" sx={{ mr: 1.25 }} />
              ایجاد اتوماسیون
            </MenuItem>

            <Divider />

            <MenuItem onClick={() => handleNavigate("/reports/automation")}>
              <AssessmentOutlined fontSize="small" sx={{ mr: 1.25 }} />
              گزارش اتوماسیون‌ها
            </MenuItem>
          </Menu>
        </Stack>

        <Box
          sx={{
            height: 260,
            display: "flex",
            alignItems: "flex-end",
            gap: {
              xs: 0.75,
              sm: 1.5,
            },
            px: 1,
            pb: 2,
          }}
        >
          {values.map((value, index) => (
            <Box
              key={index}
              sx={{
                flex: 1,
                height: `${value}%`,
                minHeight: 20,
                borderRadius: "8px 8px 3px 3px",
                backgroundColor: "primary.main",
                opacity: 0.9,
                transition: "all 0.2s ease",
                "&:hover": {
                  opacity: 1,
                  transform: "scaleY(1.03)",
                },
              }}
            />
          ))}
        </Box>

        <Box sx={{ display: "flex", px: 1 }}>
          {days.map((day) => (
            <Typography
              key={day}
              variant="caption"
              color="text.secondary"
              sx={{
                flex: 1,
                textAlign: "center",
              }}
            >
              {day}
            </Typography>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default AutomationActivity;

import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import {
  AddOutlined,
  Instagram,
  MoreVertOutlined,
  SettingsOutlined,
  VisibilityOutlined,
} from "@mui/icons-material";

import { instagramAccounts } from "../data/dashboardData";

const InstagramAccounts = () => {
  const navigate = useNavigate();
  const [menuAnchor, setMenuAnchor] = useState(null);

  const totalFollowers = useMemo(
    () =>
      instagramAccounts.reduce(
        (total, account) => total + account.followers,
        0,
      ),
    [],
  );

  const handleNavigate = (path) => {
    setMenuAnchor(null);
    navigate(path);
  };

  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        mb: 3,
      }}
    >
      <CardContent sx={{ p: 0 }}>
        <Box sx={{ p: 2.5 }}>
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Box>
              <Typography variant="h6" fontWeight={700}>
                حساب‌های اینستاگرام
              </Typography>

              <Typography variant="caption" color="text.secondary">
                {instagramAccounts.length} حساب متصل{"  "}
                {totalFollowers.toLocaleString("fa-IR")} دنبال‌کننده
              </Typography>
            </Box>

            <IconButton
              size="small"
              onClick={(event) => setMenuAnchor(event.currentTarget)}
              aria-label="منوی حساب‌های اینستاگرام"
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
              <MenuItem onClick={() => handleNavigate("/instagram/accounts")}>
                <Instagram fontSize="small" sx={{ mr: 1.25 }} />
                مشاهده حساب‌ها
              </MenuItem>

              <MenuItem
                onClick={() => handleNavigate("/instagram/accounts/add")}
              >
                <AddOutlined fontSize="small" sx={{ mr: 1.25 }} />
                افزودن حساب اینستاگرام
              </MenuItem>

              <Divider />

              <MenuItem onClick={() => handleNavigate("/settings/instagram")}>
                <SettingsOutlined fontSize="small" sx={{ mr: 1.25 }} />
                تنظیمات اینستاگرام
              </MenuItem>
            </Menu>
          </Stack>
        </Box>

        <Divider />

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>حساب</TableCell>
                <TableCell>دنبال‌کنندگان</TableCell>
                <TableCell>دایرکت</TableCell>
                <TableCell>کامنت</TableCell>
                <TableCell>وضعیت</TableCell>
                <TableCell align="right">عملیات</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {instagramAccounts.map((account) => (
                <TableRow key={account.id} hover>
                  <TableCell>
                    <Stack
                      direction="row"
                      sx={{ alignItems: "center" }}
                      spacing={1.5}
                    >
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: "primary.main",
                          color: "primary.contrastText",
                        }}
                      >
                        <Instagram fontSize="small" />
                      </Box>

                      <Box>
                        <Typography variant="body2" fontWeight={600}>
                          {account.name}
                        </Typography>

                        <Typography variant="caption" color="text.secondary">
                          {account.username}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>

                  <TableCell>
                    {account.followers.toLocaleString("fa-IR")}
                  </TableCell>

                  <TableCell>
                    {account.messages.toLocaleString("fa-IR")}
                  </TableCell>

                  <TableCell>
                    {account.comments.toLocaleString("fa-IR")}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label="فعال"
                      size="small"
                      color="success"
                      variant="outlined"
                    />
                  </TableCell>

                  <TableCell align="right">
                    <IconButton
                      size="small"
                      onClick={() => navigate("/instagram/accounts")}
                      aria-label={`مشاهده ${account.username}`}
                    >
                      <VisibilityOutlined fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
};

export default InstagramAccounts;

import React from "react";

import {
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import {
  BoltOutlined,
  ChatBubbleOutlineOutlined,
  CommentOutlined,
  SmartToyOutlined,
} from "@mui/icons-material";

import { recentActivities } from "../data/dashboardData";

const groups = [
  {
    type: "comment",
    title: "کامنت‌ها",
    icon: <CommentOutlined fontSize="small" />,
  },
  {
    type: "message",
    title: "دایرکت‌ها",
    icon: <ChatBubbleOutlineOutlined fontSize="small" />,
  },
  {
    type: "ai",
    title: "فعالیت‌های AI",
    icon: <SmartToyOutlined fontSize="small" />,
  },
  {
    type: "automation",
    title: "اتوماسیون‌ها",
    icon: <BoltOutlined fontSize="small" />,
  },
];

const RecentActivities = () => {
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
        <Typography variant="h6" fontWeight={700} sx={{ mb: 2.5 }}>
          آخرین فعالیت‌ها
        </Typography>

        {groups.map((group) => {
          const items = recentActivities.filter(
            (activity) => activity.type === group.type,
          );

          return (
            <Box key={group.type} sx={{ mb: 2 }}>
              <Stack
                direction="row"
                spacing={1}
                sx={{
                  alignItems: "center",
                  mb: 1,
                  px: 1.25,
                  py: 1,
                  borderRadius: 2,
                  backgroundColor: "action.hover",
                }}
              >
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: 1.5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "background.paper",
                  }}
                >
                  {group.icon}
                </Box>

                <Typography variant="body2" fontWeight={700}>
                  {group.title}
                </Typography>

                <Chip
                  label={items.length}
                  size="small"
                  sx={{
                    height: 22,
                    minWidth: 28,
                    fontSize: 11,
                    ml: "auto",
                  }}
                />
              </Stack>

              <Stack spacing={0}>
                {items.length > 0 ? (
                  items.map((activity, index) => (
                    <React.Fragment key={activity.id}>
                      <Stack
                        direction="row"
                        spacing={1.5}
                        sx={{
                          py: 1.25,
                          px: 1,
                          alignItems: "center",
                        }}
                      >
                        <Box
                          sx={{
                            width: 36,
                            height: 36,
                            flexShrink: 0,
                            borderRadius: 1.75,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            backgroundColor: "action.hover",
                          }}
                        >
                          {group.icon}
                        </Box>

                        <Box sx={{ flex: 1, minWidth: 0 }}>
                          <Typography
                            variant="body2"
                            fontWeight={600}
                            sx={{ mb: 0.25 }}
                          >
                            {activity.title}
                          </Typography>

                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{
                              display: "block",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {activity.description}
                          </Typography>

                          <Typography variant="caption" color="text.secondary">
                            {activity.time}
                          </Typography>
                        </Box>

                        <Chip
                          label={activity.status}
                          size="small"
                          color="success"
                          variant="outlined"
                        />
                      </Stack>

                      {index < items.length - 1 && <Divider />}
                    </React.Fragment>
                  ))
                ) : (
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{
                      display: "block",
                      textAlign: "center",
                      py: 2,
                    }}
                  >
                    فعالیتی وجود ندارد
                  </Typography>
                )}
              </Stack>
            </Box>
          );
        })}
      </CardContent>
    </Card>
  );
};

export default RecentActivities;

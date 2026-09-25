import { Avatar, Box, Typography } from "@mui/material";

import {
  AutoAwesomeRounded,
  FavoriteBorderRounded,
  ChatBubbleOutlineRounded,
  SendRounded,
  BookmarkBorderRounded,
  MoreHorizRounded,
} from "@mui/icons-material";

import MobilePreview from "../../../../components/MobilePreview";

const automationTypeLabel = {
  comment: "کامنت",
  direct: "دایرکت",
  story: "استوری",
  mention: "منشن",
  keyword: "کلمه کلیدی",
};

const AutomationPreview = ({
  enabled,
  name,
  description,
  automationType,
  accountUsername,
}) => {
  return (
    <Box
      sx={{
        position: {
          xs: "relative",
          lg: "sticky",
        },
        top: {
          lg: 24,
        },
        display: "flex",
        justifyContent: "center",
        order: {
          xs: -1,
          lg: 0,
        },
      }}
    >
      <MobilePreview>
        {/* Instagram Header */}
        <Box
          sx={{
            height: 52,
            px: 1.75,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid",
            borderColor: "divider",
          }}
        >
          <Typography
            sx={{
              fontSize: 18,
              fontWeight: 800,
            }}
          >
            Instagram
          </Typography>

          <MoreHorizRounded sx={{ fontSize: 22 }} />
        </Box>

        {/* Profile */}
        <Box
          dir="rtl"
          sx={{
            px: 1.75,
            py: 1.5,
            display: "flex",
            alignItems: "center",
            gap: 1.25,
          }}
        >
          <Avatar
            sx={{
              width: 38,
              height: 38,
              fontSize: 14,
              fontWeight: 700,
              bgcolor: "primary.main",
            }}
          >
            {accountUsername.charAt(1).toUpperCase()}
          </Avatar>

          <Box
            sx={{
              minWidth: 0,
              flex: 1,
            }}
          >
            <Typography
              noWrap
              sx={{
                fontSize: 12,
                fontWeight: 700,
                direction: "rtl",
                textAlign: "left",
              }}
            >
              {accountUsername}
            </Typography>

            <Typography
              noWrap
              sx={{
                fontSize: 10,
                color: "text.secondary",
              }}
            >
              {enabled ? "اتوماسیون فعال" : "اتوماسیون غیرفعال"}
            </Typography>
          </Box>
        </Box>

        {/* Post */}
        <Box
          sx={{
            mx: 1.75,
            height: 245,
            borderRadius: 2.5,
            bgcolor: "action.hover",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <Box
            dir="rtl"
            sx={{
              textAlign: "center",
              px: 2,
            }}
          >
            <AutoAwesomeRounded
              sx={{
                fontSize: 42,
                color: "primary.main",
                mb: 1,
              }}
            />

            <Typography
              sx={{
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              {name || "نام اتوماسیون"}
            </Typography>

            <Typography
              sx={{
                mt: 0.75,
                fontSize: 10,
                lineHeight: 1.8,
                color: "text.secondary",
              }}
            >
              {description || "توضیحات اتوماسیون در این قسمت نمایش داده می‌شود"}
            </Typography>
          </Box>
        </Box>

        {/* Actions */}
        <Box
          sx={{
            px: 1.75,
            py: 1.25,
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <FavoriteBorderRounded sx={{ fontSize: 21 }} />
          <ChatBubbleOutlineRounded sx={{ fontSize: 21 }} />
          <SendRounded sx={{ fontSize: 21 }} />

          <Box sx={{ flex: 1 }} />

          <BookmarkBorderRounded sx={{ fontSize: 21 }} />
        </Box>

        {/* Automation Info */}
        <Box
          dir="rtl"
          sx={{
            px: 1.75,
          }}
        >
          <Box
            sx={{
              px: 1.5,
              py: 1.25,
              borderRadius: 2,
              bgcolor: "action.hover",
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <Typography
              sx={{
                fontSize: 10,
                color: "text.secondary",
              }}
            >
              نوع اتوماسیون
            </Typography>

            <Typography
              sx={{
                mt: 0.35,
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              {automationTypeLabel[automationType]}
            </Typography>
          </Box>

          <Typography
            sx={{
              mt: 1,
              fontSize: 9,
              color: enabled ? "success.main" : "text.secondary",
              textAlign: "center",
            }}
          >
            {enabled ? "● اتوماسیون فعال است" : "● اتوماسیون غیرفعال است"}
          </Typography>
        </Box>

        {/* Bottom Navigation */}
        <Box
          sx={{
            mt: "auto",
            minHeight: 48,
            px: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid",
            borderColor: "divider",
          }}
        >
          <Box
            sx={{
              width: 18,
              height: 18,
              borderRadius: 1,
              bgcolor: "text.primary",
            }}
          />

          <Box
            sx={{
              width: 18,
              height: 18,
              border: "1.5px solid",
              borderColor: "text.primary",
              borderRadius: "50%",
            }}
          />

          <Box
            sx={{
              width: 18,
              height: 18,
              border: "1.5px solid",
              borderColor: "text.primary",
              borderRadius: 1,
            }}
          />

          <Avatar
            sx={{
              width: 21,
              height: 21,
            }}
          />
        </Box>
      </MobilePreview>
    </Box>
  );
};

export default AutomationPreview;

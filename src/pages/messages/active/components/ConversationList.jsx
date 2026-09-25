import { Avatar, Badge, Box, Divider, Stack, Typography } from "@mui/material";

const ConversationList = ({
  conversations,
  selectedConversation,
  onSelect,
  loading,
}) => {
  return (
    <Box
      sx={{
        borderLeft: {
          md: "1px solid",
        },
        borderBottom: {
          xs: "1px solid",
          md: "none",
        },
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <Box
        sx={{
          px: 2.5,
          py: 2,
        }}
      >
        <Typography variant="subtitle1" fontWeight={700}>
          گفتگوها
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {conversations.length} گفتگوی فعال
        </Typography>
      </Box>

      <Divider />

      {loading ? (
        <Box sx={{ p: 2.5 }}>
          <Typography variant="body2" color="text.secondary">
            در حال دریافت گفتگوها...
          </Typography>
        </Box>
      ) : conversations.length === 0 ? (
        <Box sx={{ p: 2.5 }}>
          <Typography variant="body2" color="text.secondary">
            گفتگویی وجود ندارد.
          </Typography>
        </Box>
      ) : (
        <Stack>
          {conversations.map((conversation, index) => {
            const username =
              conversation.participant_username ||
              conversation.participant_name ||
              "کاربر";

            const preview =
              conversation.last_message_preview ||
              conversation.latest_message?.body ||
              "";

            const isSelected = selectedConversation?.id === conversation.id;

            return (
              <Box key={conversation.id}>
                <Box
                  onClick={() => onSelect(conversation)}
                  sx={{
                    px: 2,
                    py: 1.75,
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    cursor: "pointer",
                    transition: "background-color 0.2s ease",
                    bgcolor: isSelected ? "action.hover" : "transparent",

                    "&:hover": {
                      bgcolor: "action.hover",
                    },
                  }}
                >
                  <Badge
                    badgeContent={conversation.unread_count || 0}
                    color="primary"
                    invisible={!conversation.unread_count}
                  >
                    <Avatar
                      src={
                        conversation.participant_profile_picture || undefined
                      }
                      sx={{
                        width: 42,
                        height: 42,
                        bgcolor: "action.selected",
                        color: "text.primary",
                        fontWeight: 700,
                        fontSize: "0.9rem",
                      }}
                    >
                      {username.charAt(0).toUpperCase()}
                    </Avatar>
                  </Badge>

                  <Box sx={{ minWidth: 0, flex: 1 }}>
                    <Typography
                      variant="subtitle2"
                      fontWeight={700}
                      sx={{
                        direction: "rtl",
                        textAlign: "left",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      @{username.replace(/^@/, "")}
                    </Typography>

                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{
                        display: "block",
                        mt: 0.25,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {preview}
                    </Typography>
                  </Box>
                </Box>

                {index < conversations.length - 1 && <Divider />}
              </Box>
            );
          })}
        </Stack>
      )}
    </Box>
  );
};

export default ConversationList;

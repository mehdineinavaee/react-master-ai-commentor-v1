import { Avatar, Box, Divider, Stack, Typography } from "@mui/material";

const ConversationList = ({ conversations, selectedUsername, onSelect }) => {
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

      <Stack>
        {conversations.map((conversation, index) => (
          <Box key={conversation.username}>
            <Box
              onClick={() => onSelect(conversation.username)}
              sx={{
                px: 2,
                py: 1.75,
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                cursor: "pointer",
                transition: "background-color 0.2s ease",
                bgcolor:
                  selectedUsername === conversation.username
                    ? "action.hover"
                    : "transparent",

                "&:hover": {
                  bgcolor: "action.hover",
                },
              }}
            >
              <Avatar
                sx={{
                  width: 42,
                  height: 42,
                  bgcolor: "action.selected",
                  color: "text.primary",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                }}
              >
                {conversation.username.charAt(1).toUpperCase()}
              </Avatar>

              <Box sx={{ minWidth: 0 }}>
                <Typography
                  variant="subtitle2"
                  fontWeight={700}
                  sx={{
                    direction: "rtl",
                    textAlign: "left",
                  }}
                >
                  {conversation.username}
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
                  {conversation.message}
                </Typography>
              </Box>
            </Box>

            {index < conversations.length - 1 && <Divider />}
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

export default ConversationList;

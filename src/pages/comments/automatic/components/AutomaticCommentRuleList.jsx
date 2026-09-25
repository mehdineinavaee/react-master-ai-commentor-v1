import { Box, Card, CardContent, Divider, Typography } from "@mui/material";

import AutomaticCommentRuleItem from "./AutomaticCommentRuleItem";

const AutomaticCommentRuleList = ({
  rules,
  selectedId,
  onSelect,
  onToggle,
  onDelete,
}) => {
  return (
    <Card
      sx={{
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
        overflow: "hidden",
      }}
    >
      <CardContent sx={{ p: 0 }}>
        {rules.length === 0 ? (
          <Box
            sx={{
              py: 6,
              px: 3,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
            }}
          >
            <Typography color="text.secondary">
              هنوز قانونی برای پاسخ خودکار ثبت نشده است.
            </Typography>
          </Box>
        ) : (
          rules.map((rule, index) => (
            <Box key={rule.id}>
              <AutomaticCommentRuleItem
                rule={rule}
                selected={selectedId === rule.id}
                onSelect={onSelect}
                onToggle={onToggle}
                onDelete={onDelete}
              />

              {index < rules.length - 1 && <Divider />}
            </Box>
          ))
        )}
      </CardContent>
    </Card>
  );
};

export default AutomaticCommentRuleList;

import { Card, CardContent } from "@mui/material";
import AutomaticMessageItem from "./AutomaticMessageItem";
const AutomaticMessageList = ({ messages, selectedId, onSelect, onToggle }) => {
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
        
        {messages.map((message, index) => (
          <AutomaticMessageItem
            key={message.id}
            message={message}
            selected={selectedId === message.id}
            isLast={index === messages.length - 1}
            onSelect={onSelect}
            onToggle={onToggle}
          />
        ))}
      </CardContent>
    </Card>
  );
};
export default AutomaticMessageList;

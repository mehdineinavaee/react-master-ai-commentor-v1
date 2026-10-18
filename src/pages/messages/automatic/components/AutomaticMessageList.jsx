import { Card } from "@mui/material";
import AutomaticMessageItem from "./AutomaticMessageItem";

const AutomaticMessageList = ({
  messages,
  selectedId,
  onSelect,
  onToggle,
  onEdit,
  onDelete,
  deletingId,
}) => {
  return (
    <Card
      sx={{
        overflow: "hidden",
        borderRadius: 3,
      }}
    >
      {messages.map((message, index) => (
        <AutomaticMessageItem
          key={message.id}
          message={message}
          selected={message.id === selectedId}
          isLast={index === messages.length - 1}
          onSelect={onSelect}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
          deleting={deletingId === message.id}
        />
      ))}{" "}
    </Card>
  );
};

export default AutomaticMessageList;

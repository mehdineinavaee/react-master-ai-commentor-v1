import { Card, CardContent } from "@mui/material";

import TransactionItem from "./TransactionItem";

const TransactionList = ({ items, type }) => {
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
        {items.map((item, index) => (
          <TransactionItem
            key={item.id}
            item={item}
            type={type}
            divider={index < items.length - 1}
          />
        ))}
      </CardContent>
    </Card>
  );
};

export default TransactionList;

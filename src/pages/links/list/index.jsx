import { Box, Button, Card, CardContent } from "@mui/material";
import { AddRounded, LinkRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import LinkItem from "./components/LinkItem";
import { links } from "./data/linksData";

const LinksList = () => {
  return (
    <Box>
      <PageHeader
        title="لیست لینک‌ها"
        description="مدیریت لینک‌های ساخته شده"
        icon={LinkRounded}
        action={
          <Button
            variant="contained"
            size="large"
            startIcon={<AddRounded />}
            sx={{
              borderRadius: 2.5,
              px: 2,
              fontWeight: 600,
              boxShadow: "none",
              "&:hover": {
                boxShadow: "none",
              },
            }}
          >
            لینک جدید
          </Button>
        }
      />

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
          {links.map((link, index) => (
            <LinkItem
              key={link.id}
              link={link}
              showDivider={index !== links.length - 1}
            />
          ))}
        </CardContent>
      </Card>
    </Box>
  );
};

export default LinksList;

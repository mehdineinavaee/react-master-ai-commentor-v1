import { Box, Button, Card, CardContent } from "@mui/material";
import { AddRounded, MenuBookRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import KnowledgeSourceItem from "./components/KnowledgeSourceItem";
import { knowledgeSources } from "./data/aiKnowledgeData";

const AIKnowledge = () => {
  return (
    <Box>
      <PageHeader
        title="پایگاه دانش"
        description="منابعی که هوش مصنوعی برای پاسخ‌گویی استفاده می‌کند"
        icon={MenuBookRounded}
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
            افزودن منبع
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
          {knowledgeSources.map((source, index) => (
            <KnowledgeSourceItem
              key={source.id}
              source={source}
              showDivider={index < knowledgeSources.length - 1}
            />
          ))}
        </CardContent>
      </Card>
    </Box>
  );
};

export default AIKnowledge;

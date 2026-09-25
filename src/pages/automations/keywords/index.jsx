import { useState } from "react";
import { Box } from "@mui/material";
import { KeyRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import KeywordAutomationForm from "./components/KeywordAutomationForm";
import KeywordAutomationPreview from "./components/KeywordAutomationPreview";

const initialKeywords = ["قیمت", "خرید", "سفارش", "اطلاعات", "مشاوره"];

const AutomationKeywords = () => {
  const [keywords, setKeywords] = useState(initialKeywords);
  const [newKeyword, setNewKeyword] = useState("");

  const handleAddKeyword = () => {
    const keyword = newKeyword.trim();

    if (!keyword || keywords.includes(keyword)) {
      return;
    }

    setKeywords((current) => [...current, keyword]);
    setNewKeyword("");
  };

  const handleDeleteKeyword = (keywordToDelete) => {
    setKeywords((current) =>
      current.filter((keyword) => keyword !== keywordToDelete),
    );
  };

  return (
    <Box>
      <PageHeader
        title="کلمات کلیدی"
        description="مدیریت کلمات فعال‌کننده اتوماسیون"
        icon={KeyRounded}
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 900px) 340px",
          },
          gap: {
            xs: 3,
            lg: 5,
          },
          alignItems: "start",
        }}
      >
        <KeywordAutomationForm
          keywords={keywords}
          newKeyword={newKeyword}
          onNewKeywordChange={setNewKeyword}
          onAddKeyword={handleAddKeyword}
          onDeleteKeyword={handleDeleteKeyword}
        />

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
          <KeywordAutomationPreview keywords={keywords} />
        </Box>
      </Box>
    </Box>
  );
};

export default AutomationKeywords;

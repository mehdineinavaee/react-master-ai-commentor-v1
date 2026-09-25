import { useState } from "react";

import { AddRounded, ChatRounded } from "@mui/icons-material";
import { Box, Button } from "@mui/material";

import PageHeader from "../../../components/PageHeader";

import AutomaticCommentRuleList from "./components/AutomaticCommentRuleList";
import AutomaticCommentPreview from "./components/AutomaticCommentPreview";

import { initialRules } from "./data/automaticCommentsData";

const AutomaticComments = () => {
  const [rules, setRules] = useState(initialRules);
  const [selectedId, setSelectedId] = useState(initialRules[0]?.id);

  const selectedRule = rules.find((rule) => rule.id === selectedId) || rules[0];

  const handleToggle = (id, checked) => {
    setRules((current) =>
      current.map((rule) =>
        rule.id === id ? { ...rule, active: checked } : rule,
      ),
    );
  };

  const handleDelete = (id) => {
    setRules((current) => {
      const updated = current.filter((rule) => rule.id !== id);

      if (id === selectedId) {
        setSelectedId(updated[0]?.id);
      }

      return updated;
    });
  };

  const handleSelect = (id) => {
    setSelectedId(id);
  };

  return (
    <Box>
      <PageHeader
        title="کامنت‌های خودکار"
        description="مدیریت پاسخ خودکار به کامنت‌ها"
        icon={ChatRounded}
        action={
          <Button
            variant="contained"
            startIcon={<AddRounded />}
            sx={{
              borderRadius: 2.5,
              px: 2,
              py: 1,
              fontWeight: 600,
              boxShadow: "none",

              "&:hover": {
                boxShadow: "none",
              },
            }}
          >
            قانون جدید
          </Button>
        }
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 850px) 340px",
          },
          gap: {
            xs: 3,
            lg: 5,
          },
          alignItems: "start",
        }}
      >
        <AutomaticCommentRuleList
          rules={rules}
          selectedId={selectedId}
          onSelect={handleSelect}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />

        <AutomaticCommentPreview selectedRule={selectedRule} />
      </Box>
    </Box>
  );
};

export default AutomaticComments;

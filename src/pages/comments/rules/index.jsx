import { useState } from "react";

import { AddRounded, RuleRounded } from "@mui/icons-material";
import { Box, Button } from "@mui/material";

import PageHeader from "../../../components/PageHeader";

import CommentRuleForm from "./components/CommentRuleForm";
import CommentRulePreview from "./components/CommentRulePreview";

const CommentRules = () => {
  const [condition, setCondition] = useState("contains");
  const [keyword, setKeyword] = useState("");
  const [action, setAction] = useState("reply");
  const [response, setResponse] = useState("");

  return (
    <Box>
      <PageHeader
        title="قوانین کامنت"
        description="تعریف قوانین برای مدیریت کامنت‌ها"
        icon={RuleRounded}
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
        <CommentRuleForm
          condition={condition}
          keyword={keyword}
          action={action}
          response={response}
          onConditionChange={setCondition}
          onKeywordChange={setKeyword}
          onActionChange={setAction}
          onResponseChange={setResponse}
        />

        <CommentRulePreview
          condition={condition}
          keyword={keyword}
          action={action}
          response={response}
        />
      </Box>
    </Box>
  );
};

export default CommentRules;

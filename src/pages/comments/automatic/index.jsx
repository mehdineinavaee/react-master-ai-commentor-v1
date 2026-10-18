import { useContext, useEffect, useMemo, useState } from "react";

import { CircularProgress, Box, Button } from "@mui/material";

import { AddRounded, ChatRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

import AutomationsContext from "../../../context/AutomationsContext";
import { useSnackbarContext } from "../../../context/SnackbarContext";

import AutomaticCommentRuleList from "./components/AutomaticCommentRuleList";
import AutomaticCommentPreview from "./components/AutomaticCommentPreview";
import CommentRuleDialog from "./components/CommentRuleDialog";

const AutomaticComments = () => {
  const {
    automationRules,
    getAutomationRules,
    createAutomationRule,
    toggleAutomationRule,
    deleteAutomationRule,
  } = useContext(AutomationsContext);

  const { handleOpenSnackbar } = useSnackbarContext();

  const [selectedId, setSelectedId] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    getAutomationRules({ scope: "comment" });
  }, [getAutomationRules]);

  const rules = useMemo(
    () =>
      automationRules.data.map((rule) => ({
        ...rule,
        active: rule.is_active,
        trigger: rule.value,
      })),
    [automationRules.data],
  );

  const selectedRule = rules.find((rule) => rule.id === selectedId) ?? rules[0];

  const handleToggle = async (id, checked) => {
    try {
      const response = await toggleAutomationRule(id);

      if (response?.status >= 200 && response?.status <= 206) {
        handleOpenSnackbar({
          message: checked ? "قانون فعال شد." : "قانون غیرفعال شد.",
        });
      }
    } catch (ex) {
      handleOpenSnackbar({
        severity: "error",
        message: "تغییر وضعیت قانون با خطا مواجه شد.",
      });
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await deleteAutomationRule(id);

      if (response?.status >= 200 && response?.status <= 206) {
        if (id === selectedId) {
          setSelectedId(null);
        }

        handleOpenSnackbar({
          message: response?.data?.message ?? "قانون حذف شد.",
        });
      }
    } catch (ex) {
      handleOpenSnackbar({
        severity: "error",
        message: "حذف قانون با خطا مواجه شد.",
      });
    }
  };

  const handleSelect = (id) => {
    setSelectedId(id);
  };

  const handleCreate = () => {
    setDialogOpen(true);
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
  };

  const handleDialogSubmit = async (obj) => {
    try {
      const response = await createAutomationRule({
        ...obj,
        scope: "comment",
        condition: "keyword",
        operator: "contains",
        action: "reply",
      });

      if (response?.status >= 200 && response?.status <= 206) {
        handleOpenSnackbar({
          message: response?.data?.message ?? "قانون ایجاد شد.",
        });

        return true;
      }

      return false;
    } catch (ex) {
      handleOpenSnackbar({
        severity: "error",
        message: "ایجاد قانون با خطا مواجه شد.",
      });

      return false;
    }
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
            onClick={handleCreate}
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

      {automationRules.loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            py: 8,
          }}
        >
          <CircularProgress />
        </Box>
      ) : (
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
            selectedId={selectedRule?.id}
            onSelect={handleSelect}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />

          <AutomaticCommentPreview selectedRule={selectedRule} />
        </Box>
      )}

      <CommentRuleDialog
        open={dialogOpen}
        onClose={handleDialogClose}
        onSubmit={handleDialogSubmit}
      />
    </Box>
  );
};

export default AutomaticComments;

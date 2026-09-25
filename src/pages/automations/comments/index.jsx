import { useState } from "react";

import { AddRounded, ChatRounded } from "@mui/icons-material";

import { Box, Button } from "@mui/material";

import PageHeader from "../../../components/PageHeader";

import CommentRuleList from "./components/CommentRuleList";
import CommentRuleEditDialog from "./components/CommentRuleEditDialog";
import CommentRuleDeleteDialog from "./components/CommentRuleDeleteDialog";
import CommentAutomationPreview from "./components/CommentAutomationPreview";

import { initialCommentRules } from "../data/commentRulesData";

const AutomationComments = () => {
  const [rows, setRows] = useState(initialCommentRules);
  const [selectedId, setSelectedId] = useState(
    initialCommentRules[0]?.id || null,
  );

  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const [editingRule, setEditingRule] = useState(null);
  const [deletingRule, setDeletingRule] = useState(null);

  const selectedRule =
    rows.find((row) => row.id === selectedId) || rows[0] || null;

  const handleToggle = (id, checked) => {
    setRows((current) =>
      current.map((row) =>
        row.id === id
          ? {
              ...row,
              active: checked,
            }
          : row,
      ),
    );
  };

  const handleSelect = (id) => {
    setSelectedId(id);
  };

  const handleEdit = (id) => {
    const rule = rows.find((row) => row.id === id);

    if (!rule) return;

    setSelectedId(id);
    setEditingRule({ ...rule });
    setEditDialogOpen(true);
  };

  const handleCloseEdit = () => {
    setEditDialogOpen(false);
    setEditingRule(null);
  };

  const handleSaveEdit = () => {
    if (!editingRule) return;

    setRows((current) =>
      current.map((row) => (row.id === editingRule.id ? editingRule : row)),
    );

    setSelectedId(editingRule.id);
    handleCloseEdit();
  };

  const handleDeleteClick = (id) => {
    const rule = rows.find((row) => row.id === id);

    if (!rule) return;

    setDeletingRule(rule);
    setDeleteDialogOpen(true);
  };

  const handleCloseDelete = () => {
    setDeleteDialogOpen(false);
    setDeletingRule(null);
  };

  const handleConfirmDelete = () => {
    if (!deletingRule) return;

    const deletedId = deletingRule.id;

    setRows((current) => current.filter((row) => row.id !== deletedId));

    if (selectedId === deletedId) {
      const remainingRows = rows.filter((row) => row.id !== deletedId);

      setSelectedId(remainingRows[0]?.id || null);
    }

    handleCloseDelete();
  };

  return (
    <Box>
      <PageHeader
        title="اتوماسیون کامنت"
        description="مدیریت پاسخ‌های خودکار به کامنت‌ها"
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
            lg: "minmax(0, 1fr) 340px",
          },
          gap: {
            xs: 3,
            lg: 5,
          },
          alignItems: "start",
        }}
      >
        <CommentRuleList
          rows={rows}
          selectedId={selectedId}
          onSelect={handleSelect}
          onToggle={handleToggle}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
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
          <CommentAutomationPreview selectedRule={selectedRule} />
        </Box>
      </Box>

      <CommentRuleEditDialog
        open={editDialogOpen}
        rule={editingRule}
        onChange={setEditingRule}
        onClose={handleCloseEdit}
        onSave={handleSaveEdit}
      />

      <CommentRuleDeleteDialog
        open={deleteDialogOpen}
        rule={deletingRule}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
      />
    </Box>
  );
};

export default AutomationComments;

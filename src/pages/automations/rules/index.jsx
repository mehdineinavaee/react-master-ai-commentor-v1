import { useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import { AddRounded, RuleRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import AutomationRuleCard from "./components/AutomationRuleCard";
import AutomationRuleDialog from "./components/AutomationRuleDialog";
import { initialAutomationRules } from "./data/automationRulesData";

const AutomationRules = () => {
  const [rules, setRules] = useState(initialAutomationRules);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingRule, setEditingRule] = useState(null);

  const handleOpenCreate = () => {
    setEditingRule(null);
    setDialogOpen(true);
  };

  const handleOpenEdit = (rule) => {
    setEditingRule(rule);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingRule(null);
  };

  const handleSaveRule = (ruleData) => {
    if (editingRule) {
      setRules((current) =>
        current.map((rule) =>
          rule.id === editingRule.id
            ? {
                ...rule,
                ...ruleData,
              }
            : rule,
        ),
      );
    } else {
      setRules((current) => [
        ...current,
        {
          id: Date.now(),
          ...ruleData,
        },
      ]);
    }

    handleCloseDialog();
  };

  const handleDeleteRule = (ruleId) => {
    setRules((current) => current.filter((rule) => rule.id !== ruleId));
  };

  const handleToggleRule = (ruleId) => {
    setRules((current) =>
      current.map((rule) =>
        rule.id === ruleId
          ? {
              ...rule,
              active: !rule.active,
            }
          : rule,
      ),
    );
  };

  return (
    <Box>
      <PageHeader
        title="قوانین اتوماسیون"
        description="ساخت قوانین شرطی برای اجرای اتوماسیون"
        icon={RuleRounded}
        action={
          <Button
            variant="contained"
            size="large"
            startIcon={<AddRounded />}
            onClick={handleOpenCreate}
            sx={{
              borderRadius: 2.5,
              px: 2.5,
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

      <Card
        sx={{
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "none",
          overflow: "hidden",
        }}
      >
        <CardContent
          sx={{
            p: {
              xs: 2.5,
              sm: 3,
              md: 4,
            },
          }}
        >
          <Stack spacing={3}>
            <Box>
              <Typography variant="h6" fontWeight={700}>
                قوانین فعلی
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mt: 0.75 }}
              >
                شرایط و اقدامات خودکار تعریف‌شده برای این اتوماسیون
              </Typography>
            </Box>

            <Divider />

            {rules.length > 0 ? (
              <Stack spacing={1.5}>
                {rules.map((rule) => (
                  <AutomationRuleCard
                    key={rule.id}
                    rule={rule}
                    onEdit={handleOpenEdit}
                    onDelete={handleDeleteRule}
                    onToggle={handleToggleRule}
                  />
                ))}
              </Stack>
            ) : (
              <Box
                sx={{
                  py: 6,
                  textAlign: "center",
                  borderRadius: 2.5,
                  bgcolor: "action.hover",
                  border: "1px dashed",
                  borderColor: "divider",
                }}
              >
                <RuleRounded
                  sx={{
                    fontSize: 42,
                    color: "text.secondary",
                    mb: 1,
                  }}
                />

                <Typography fontWeight={700}>
                  هنوز قانونی ایجاد نشده است
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  برای شروع، اولین قانون اتوماسیون خود را ایجاد کنید.
                </Typography>

                <Button
                  variant="outlined"
                  startIcon={<AddRounded />}
                  onClick={handleOpenCreate}
                  sx={{
                    mt: 2,
                    borderRadius: 2.5,
                  }}
                >
                  ایجاد قانون
                </Button>
              </Box>
            )}
          </Stack>
        </CardContent>
      </Card>

      <AutomationRuleDialog
        open={dialogOpen}
        rule={editingRule}
        onClose={handleCloseDialog}
        onSave={handleSaveRule}
      />
    </Box>
  );
};

export default AutomationRules;

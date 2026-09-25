import { useEffect, useState } from "react";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
} from "@mui/material";

const conditionOptions = [
  {
    value: "keyword",
    label: "کلمه کلیدی",
  },
  {
    value: "comment",
    label: "کامنت",
  },
  {
    value: "message",
    label: "پیام",
  },
];

const valueOptions = {
  keyword: [
    {
      value: "price",
      label: "قیمت",
    },
    {
      value: "buy",
      label: "خرید",
    },
    {
      value: "order",
      label: "سفارش",
    },
  ],
  comment: [
    {
      value: "contains",
      label: "شامل کلمه مشخص",
    },
  ],
  message: [
    {
      value: "new",
      label: "پیام جدید",
    },
  ],
};

const actionOptions = [
  {
    value: "reply",
    label: "ارسال پاسخ خودکار",
  },
];

const AutomationRuleDialog = ({ open, rule, onClose, onSave }) => {
  const [condition, setCondition] = useState("keyword");
  const [value, setValue] = useState("price");
  const [action, setAction] = useState("reply");

  useEffect(() => {
    if (rule) {
      setCondition(rule.condition);
      setValue(rule.value);
      setAction(rule.action);
    } else {
      setCondition("keyword");
      setValue("price");
      setAction("reply");
    }
  }, [rule, open]);

  const handleConditionChange = (event) => {
    const nextCondition = event.target.value;
    const firstValue = valueOptions[nextCondition]?.[0]?.value ?? "";

    setCondition(nextCondition);
    setValue(firstValue);
  };

  const handleSave = () => {
    const conditionLabel =
      conditionOptions.find((item) => item.value === condition)?.label ?? "";

    const operatorLabel = "شامل";

    const valueLabel =
      valueOptions[condition]?.find((item) => item.value === value)?.label ??
      "";

    const actionLabel =
      actionOptions.find((item) => item.value === action)?.label ?? "";

    onSave({
      condition,
      conditionLabel,
      operator: "contains",
      operatorLabel,
      value,
      valueLabel,
      action,
      actionLabel,
      active: rule?.active ?? true,
    });
  };

  const currentValueOptions = valueOptions[condition] ?? [];

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle fontWeight={700}>
        {rule ? "ویرایش قانون" : "ایجاد قانون جدید"}
      </DialogTitle>

      <DialogContent>
        <Stack spacing={2.5} sx={{ pt: 1 }}>
          <FormControl fullWidth>
            <InputLabel id="rule-condition-dialog-label">اگر</InputLabel>

            <Select
              labelId="rule-condition-dialog-label"
              value={condition}
              label="اگر"
              onChange={handleConditionChange}
            >
              {conditionOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel id="rule-value-dialog-label">مقدار</InputLabel>

            <Select
              labelId="rule-value-dialog-label"
              value={value}
              label="مقدار"
              onChange={(event) => setValue(event.target.value)}
            >
              {currentValueOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel id="rule-action-dialog-label">آنگاه</InputLabel>

            <Select
              labelId="rule-action-dialog-label"
              value={action}
              label="آنگاه"
              onChange={(event) => setAction(event.target.value)}
            >
              {actionOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      </DialogContent>

      <DialogActions
        sx={{
          px: 3,
          pb: 2.5,
        }}
      >
        <Button
          onClick={onClose}
          sx={{
            borderRadius: 2,
          }}
        >
          انصراف
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
          sx={{
            borderRadius: 2,
            boxShadow: "none",
            "&:hover": {
              boxShadow: "none",
            },
          }}
        >
          {rule ? "ذخیره تغییرات" : "ایجاد قانون"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AutomationRuleDialog;

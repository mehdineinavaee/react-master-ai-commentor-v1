import { useCallback, useEffect, useState } from "react";

import { Alert, Box, Button, Card, CardContent, Snackbar } from "@mui/material";
import { AddRounded, MenuBookRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import useServices from "../../../utils/useServices";

import KnowledgeSourceItem from "./components/KnowledgeSourceItem";

const AIKnowledge = () => {
  const { getMethod, postMethod, deleteMethod } = useServices();

  const [knowledgeSources, setKnowledgeSources] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  // ==================================================
  // GET KNOWLEDGE
  // ==================================================

  const loadKnowledge = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMethod("/ai/knowledge");

      const data = response?.data;

      if (response?.status >= 200 && response?.status <= 206) {
        setKnowledgeSources(
          Array.isArray(data?.data)
            ? data.data
            : Array.isArray(data)
              ? data
              : [],
        );

        return;
      }

      setError("دریافت منابع دانش انجام نشد.");
    } catch (err) {
      console.error("Error loading AI knowledge:", err);

      setError(
        err?.response?.data?.message || "دریافت منابع دانش با خطا مواجه شد.",
      );
    } finally {
      setLoading(false);
    }
  }, [getMethod]);

  useEffect(() => {
    loadKnowledge();
  }, [loadKnowledge]);

  // ==================================================
  // ADD KNOWLEDGE
  // ==================================================

  const handleAddSource = useCallback(async () => {
    try {
      setSaving(true);
      setError("");

      const response = await postMethod("/ai/knowledge", {
        title: "منبع دانش جدید",
        type: "Text",
        content: "",
      });

      const data = response?.data;

      if (response?.status >= 200 && response?.status <= 206) {
        const source = data?.data ?? data;

        if (source?.id) {
          setKnowledgeSources((prev) => [source, ...prev]);
        }

        setSnackbar({
          open: true,
          message: data?.message || "منبع دانش با موفقیت اضافه شد.",
          severity: "success",
        });

        return true;
      }

      setError("افزودن منبع دانش انجام نشد.");

      return false;
    } catch (err) {
      console.error("Error adding AI knowledge:", err);

      const message =
        err?.response?.data?.message || "افزودن منبع دانش با خطا مواجه شد.";

      setError(message);

      setSnackbar({
        open: true,
        message,
        severity: "error",
      });

      return false;
    } finally {
      setSaving(false);
    }
  }, [postMethod]);

  // ==================================================
  // DELETE KNOWLEDGE
  // ==================================================

  const handleDeleteSource = useCallback(
    async (source) => {
      try {
        setError("");

        const response = await deleteMethod("/ai/knowledge", source.id);

        const data = response?.data;

        if (response?.status >= 200 && response?.status <= 206) {
          setKnowledgeSources((prev) =>
            prev.filter((item) => item.id !== source.id),
          );

          setSnackbar({
            open: true,
            message: data?.message || "منبع دانش با موفقیت حذف شد.",
            severity: "success",
          });

          return true;
        }

        setError("حذف منبع دانش انجام نشد.");

        return false;
      } catch (err) {
        console.error("Error deleting AI knowledge:", err);

        const message =
          err?.response?.data?.message || "حذف منبع دانش با خطا مواجه شد.";

        setError(message);

        setSnackbar({
          open: true,
          message,
          severity: "error",
        });

        return false;
      }
    },
    [deleteMethod],
  );

  // ==================================================
  // SNACKBAR
  // ==================================================

  const handleCloseSnackbar = useCallback(() => {
    setSnackbar((prev) => ({
      ...prev,
      open: false,
    }));
  }, []);

  // ==================================================
  // RENDER
  // ==================================================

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
            disabled={saving}
            onClick={handleAddSource}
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
            {saving ? "در حال افزودن..." : "افزودن منبع"}
          </Button>
        }
      />

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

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
          {loading ? (
            <Box sx={{ p: 3 }}>در حال دریافت منابع دانش...</Box>
          ) : knowledgeSources.length === 0 ? (
            <Box
              sx={{
                p: 5,
                textAlign: "center",
                color: "text.secondary",
              }}
            >
              هنوز منبع دانشی ثبت نشده است.
            </Box>
          ) : (
            knowledgeSources.map((source, index) => (
              <KnowledgeSourceItem
                key={source.id}
                source={source}
                showDivider={index < knowledgeSources.length - 1}
                onDelete={handleDeleteSource}
              />
            ))
          )}
        </CardContent>
      </Card>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        message={snackbar.message}
      />
    </Box>
  );
};

export default AIKnowledge;

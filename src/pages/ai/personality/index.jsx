import { useCallback, useEffect, useState } from "react";

import { Alert, Box, Snackbar } from "@mui/material";
import { PsychologyRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import useServices from "../../../utils/useServices";

import AIPersonalityForm from "./components/AIPersonalityForm";
import AIPersonalityPreview from "./components/AIPersonalityPreview";

import { defaultPersonality } from "./data/aiPersonalityData";

const AIPersonality = () => {
  const { getMethod, putMethod } = useServices();

  const [personality, setPersonality] = useState(defaultPersonality);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const [saved, setSaved] = useState(false);

  // ==================================================
  // GET PERSONALITY
  // ==================================================

  const loadPersonality = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMethod("/ai/personality");

      const data = response?.data;

      if (response?.status >= 200 && response?.status <= 206) {
        const savedPersonality = data?.data ?? data;

        setPersonality({
          tone: savedPersonality?.tone ?? defaultPersonality.tone,

          instructions:
            savedPersonality?.instructions ?? defaultPersonality.instructions,

          tags: savedPersonality?.tags ?? defaultPersonality.tags ?? [],
        });

        return;
      }

      setError("دریافت شخصیت AI انجام نشد.");
    } catch (err) {
      console.error("Error loading AI personality:", err);

      setError(
        err?.response?.data?.message || "دریافت شخصیت AI با خطا مواجه شد.",
      );
    } finally {
      setLoading(false);
    }
  }, [getMethod]);

  useEffect(() => {
    loadPersonality();
  }, [loadPersonality]);

  // ==================================================
  // CHANGE
  // ==================================================

  const handleChange = useCallback((key, value) => {
    setPersonality((prev) => ({
      ...prev,
      [key]: value,
    }));

    setSaved(false);
  }, []);

  // ==================================================
  // SAVE
  // ==================================================

  const handleSave = useCallback(async () => {
    try {
      setSaving(true);
      setError("");
      setSaved(false);

      const response = await putMethod("/ai/personality", {
        tone: personality.tone,
        instructions: personality.instructions,
        tags: personality.tags ?? [],
      });

      const data = response?.data;

      if (response?.status >= 200 && response?.status <= 206) {
        const savedPersonality = data?.data ?? data;

        setPersonality({
          tone: savedPersonality?.tone ?? personality.tone,

          instructions:
            savedPersonality?.instructions ?? personality.instructions,

          tags: savedPersonality?.tags ?? personality.tags ?? [],
        });

        setSaved(true);

        return true;
      }

      setError("ذخیره شخصیت AI انجام نشد.");

      return false;
    } catch (err) {
      console.error("Error saving AI personality:", err);

      setError(
        err?.response?.data?.message || "ذخیره شخصیت AI با خطا مواجه شد.",
      );

      return false;
    } finally {
      setSaving(false);
    }
  }, [putMethod, personality]);

  // ==================================================
  // RENDER
  // ==================================================

  return (
    <Box>
      <PageHeader
        title="شخصیت AI"
        description="نحوه صحبت کردن و رفتار هوش مصنوعی را مشخص کنید"
        icon={PsychologyRounded}
      />

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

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
        <AIPersonalityForm
          personality={personality}
          loading={loading}
          saving={saving}
          onChange={handleChange}
          onSave={handleSave}
        />

        <AIPersonalityPreview personality={personality} loading={loading} />
      </Box>

      <Snackbar
        open={saved}
        autoHideDuration={3000}
        onClose={() => setSaved(false)}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
      >
        <Alert
          onClose={() => setSaved(false)}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          شخصیت AI با موفقیت ذخیره شد.
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default AIPersonality;

import { useEffect, useState } from "react";

import { Alert, Box, Snackbar } from "@mui/material";
import { PsychologyRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import AIPersonalityForm from "./components/AIPersonalityForm";
import AIPersonalityPreview from "./components/AIPersonalityPreview";
import { defaultPersonality, STORAGE_KEY } from "./data/aiPersonalityData";

const AIPersonality = () => {
  const [personality, setPersonality] = useState(defaultPersonality);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const storedPersonality = localStorage.getItem(STORAGE_KEY);

      if (storedPersonality) {
        const parsedPersonality = JSON.parse(storedPersonality);

        setPersonality({
          ...defaultPersonality,
          ...parsedPersonality,
        });
      }
    } catch (error) {
      console.error("خطا در خواندن شخصیت AI:", error);
    }
  }, []);

  const handleChange = (key, value) => {
    setPersonality((prev) => ({
      ...prev,
      [key]: value,
    }));

    setSaved(false);
  };

  const handleSave = () => {
    setSaving(true);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(personality));
      setSaved(true);
    } catch (error) {
      console.error("خطا در ذخیره شخصیت AI:", error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box>
      <PageHeader
        title="شخصیت AI"
        description="نحوه صحبت کردن و رفتار هوش مصنوعی را مشخص کنید"
        icon={PsychologyRounded}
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
        <AIPersonalityForm
          personality={personality}
          saving={saving}
          onChange={handleChange}
          onSave={handleSave}
        />

        <AIPersonalityPreview personality={personality} />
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

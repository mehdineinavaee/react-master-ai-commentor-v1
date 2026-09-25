import { useState } from "react";

import { Box } from "@mui/material";

import { AutoAwesomeRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

import AutomationForm from "./components/AutomationForm";
import AutomationPreview from "./components/AutomationPreview";

const AutomationCreate = () => {
  const [enabled, setEnabled] = useState(true);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [automationType, setAutomationType] = useState("comment");
  const [instagramAccount, setInstagramAccount] = useState("1");

  const accountUsername =
    instagramAccount === "1" ? "@my_business" : "@my_shop";

  const handleSave = () => {
    console.log("Save automation:", {
      enabled,
      name,
      description,
      automationType,
      instagramAccount,
    });
  };

  const handleBack = () => {
    console.log("Back");
  };

  return (
    <Box>
      <PageHeader
        title="ایجاد اتوماسیون"
        description="یک فرآیند خودکار جدید ایجاد کنید"
        icon={AutoAwesomeRounded}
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
        <AutomationForm
          enabled={enabled}
          name={name}
          description={description}
          automationType={automationType}
          instagramAccount={instagramAccount}
          onEnabledChange={setEnabled}
          onNameChange={setName}
          onDescriptionChange={setDescription}
          onAutomationTypeChange={setAutomationType}
          onInstagramAccountChange={setInstagramAccount}
          onSave={handleSave}
          onBack={handleBack}
        />

        <AutomationPreview
          enabled={enabled}
          name={name}
          description={description}
          automationType={automationType}
          accountUsername={accountUsername}
        />
      </Box>
    </Box>
  );
};

export default AutomationCreate;

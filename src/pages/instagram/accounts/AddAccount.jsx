import { useState } from "react";

import { Box } from "@mui/material";

import { Instagram } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

import AccountForm from "./components/AccountForm";
import AccountPreview from "./components/AccountPreview";

const AddAccount = () => {
  const [username, setUsername] = useState("");
  const [description, setDescription] = useState("");

  const handleConnect = () => {
    console.log("Connect Instagram account:", {
      username,
      description,
    });
  };

  const handleCancel = () => {
    console.log("Cancel");
  };

  return (
    <Box>
      <PageHeader
        title="افزودن اکانت اینستاگرام"
        description="اکانت اینستاگرام خود را به سیستم متصل کنید"
        icon={Instagram}
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 720px) 340px",
          },
          gap: {
            xs: 3,
            lg: 5,
          },
          alignItems: "start",
        }}
      >
        <AccountForm
          username={username}
          description={description}
          onUsernameChange={setUsername}
          onDescriptionChange={setDescription}
          onConnect={handleConnect}
          onCancel={handleCancel}
        />

        <AccountPreview username={username} description={description} />
      </Box>
    </Box>
  );
};

export default AddAccount;

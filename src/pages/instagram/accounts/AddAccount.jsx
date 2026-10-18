import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Box } from "@mui/material";
import { Instagram } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";

import AccountForm from "./components/AccountForm";
import AccountPreview from "./components/AccountPreview";

import useServices from "../../../utils/useServices";

const AddAccount = () => {
  const navigate = useNavigate();
  const { getMethod } = useServices();

  const [username, setUsername] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleConnect = async () => {
    const cleanUsername = username.trim().replace(/^@/, "");

    if (!cleanUsername || loading) {
      return;
    }

    setLoading(true);

    try {
      const response = await getMethod("/instagram/accounts/connect");

      const authorizationUrl = response.data?.data?.authorization_url;

      if (!authorizationUrl) {
        throw new Error("Instagram authorization URL not found.");
      }

      const url = new URL(authorizationUrl);

      const code = url.searchParams.get("code");

      if (!code) {
        throw new Error("Instagram authorization code not found.");
      }

      const params = new URLSearchParams({
        code,
        username: cleanUsername,
      });

      if (description.trim()) {
        params.set("description", description.trim());
      }

      const callbackResponse = await getMethod(
        `/instagram/accounts/callback?${params.toString()}`,
      );

      if (callbackResponse.data?.status) {
        navigate("/instagram/accounts", {
          replace: true,
        });
      }
    } catch (error) {
      console.error("Error connecting Instagram account:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/instagram/accounts");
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
          loading={loading}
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

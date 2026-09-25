import { Box } from "@mui/material";

import MobilePreview from "../../../../components/MobilePreview";

import AIChatHeader from "./AIChatHeader";
import AIChatStatus from "./AIChatStatus";
import AIChatMessages from "./AIChatMessages";
import AIChatFooter from "./AIChatFooter";

export default function AIPreview({ settings, responseText }) {
  return (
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
      <MobilePreview width={320} height={650}>
        <AIChatHeader enabled={settings.enabled} />

        <AIChatStatus settings={settings} />

        <AIChatMessages
          enabled={settings.enabled}
          responseText={responseText}
        />

        <AIChatFooter enabled={settings.enabled} />
      </MobilePreview>
    </Box>
  );
}

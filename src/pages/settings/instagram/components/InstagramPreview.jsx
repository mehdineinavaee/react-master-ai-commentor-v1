import { Box } from "@mui/material";

import MobilePreview from "../../../../components/MobilePreview";

import InstagramPreviewHeader from "./InstagramPreviewHeader";
import InstagramAccount from "./InstagramAccount";
import InstagramFeatures from "./InstagramFeatures";
import InstagramStatus from "./InstagramStatus";

export default function InstagramPreview({
  settings,
  featureItems,
  activeFeatures,
}) {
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
      <MobilePreview>
        <InstagramPreviewHeader activeFeatures={activeFeatures} />

        <InstagramAccount />

        <InstagramFeatures settings={settings} featureItems={featureItems} />

        <InstagramStatus
          disconnectNotification={settings.disconnectNotification}
        />
      </MobilePreview>
    </Box>
  );
}

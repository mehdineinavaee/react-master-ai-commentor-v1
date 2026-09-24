import { useContext, useEffect, useRef } from "react";

import { Box, Grid } from "@mui/material";

import SettingsContext from "../../../context/SettingsContext";

import PageHeader from "../../../components/PageHeader";

import ContactInfo from "./ContactInfo";
import Form from "./Form";
import GoogleMap from "./GoogleMap";

const Contact = () => {
  const { getSettings, settings } = useContext(SettingsContext);

  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) {
      return;
    }

    initialized.current = true;

    getSettings();
  }, [getSettings]);

  const data = settings?.data || {};

  return (
    <Box sx={{ width: "100%" }}>
      <PageHeader
        title="تماس با ما"
        description="برای ارتباط با ما، ارسال پیشنهاد یا مطرح کردن سوالات خود می‌توانید از اطلاعات تماس زیر استفاده کنید یا فرم را تکمیل نمایید"
      />

      <Grid container spacing={3}>
        {/* اطلاعات تماس */}
        <Grid size={{ xs: 12, md: 5 }}>
          <ContactInfo
            phone={data.phone2}
            telephone={data.tel}
            address={data.address}
            email1={data.email1}
            email2={data.email2}
          />
        </Grid>

        {/* فرم */}
        <Grid size={{ xs: 12, md: 7 }}>
          <Form />
        </Grid>

        {/* نقشه */}
        <Grid size={{ xs: 12 }}>
          <GoogleMap embedCode={data.google_map_embed_code} />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Contact;

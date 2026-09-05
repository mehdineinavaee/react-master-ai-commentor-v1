import { useContext, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import ContactContext from "../../context/ContactContext";
import {
  DialogContent,
  Typography,
  TextField,
  Stack,
  Grid,
} from "@mui/material";
import { DoneAll } from "@mui/icons-material";

const ShowContact = () => {
  const { id: contactId } = useParams();
  const { getContactById, contact } = useContext(ContactContext);
  const isMounted = useRef(false);

  useEffect(() => {
    if (!isMounted.current) {
      getContactById(contactId);
      isMounted.current = true;
    }
    // eslint-disable-next-line
  }, [contactId]);

  return (
    <DialogContent>
      <Grid container rowSpacing={1} columnSpacing={1}>
        <Grid size={{ xs: 6, sm: 6, md: 6, lg: 6, xl: 6 }}>
          <Stack direction="row" spacing={1}>
            <DoneAll color="primary" />
            <Typography
              component="span"
              variant="body1"
              color="primary"
              sx={{ fontWeight: "700" }}
            >
              نام و نام خانوادگی
            </Typography>
          </Stack>
          <TextField
            fullWidth
            variant="outlined"
            type="text"
            value={contact?.contact?.full_name ?? ""}
            slotProps={{
              htmlInput: {
                readOnly: true,
              },
            }}
          />
        </Grid>
        <Grid size={{ xs: 6, sm: 6, md: 6, lg: 6, xl: 6 }}>
          <Stack direction="row" spacing={1}>
            <DoneAll color="primary" />
            <Typography
              component="span"
              variant="body1"
              color="primary"
              sx={{ fontWeight: "700" }}
            >
              ایمیل
            </Typography>
          </Stack>
          <TextField
            fullWidth
            variant="outlined"
            type="text"
            value={contact?.contact?.email ?? ""}
            slotProps={{
              htmlInput: {
                readOnly: true,
              },
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
          <Stack direction="row" spacing={1}>
            <DoneAll color="primary" />
            <Typography
              component="span"
              variant="body1"
              color="primary"
              sx={{ fontWeight: "700" }}
            >
              موضوع
            </Typography>
          </Stack>
          <TextField
            fullWidth
            variant="outlined"
            type="text"
            value={contact?.contact?.subject ?? ""}
            slotProps={{
              htmlInput: {
                readOnly: true,
              },
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
          <Stack direction="row" spacing={1}>
            <DoneAll color="primary" />
            <Typography
              component="span"
              variant="body1"
              color="primary"
              sx={{ fontWeight: "700" }}
            >
              پیام
            </Typography>
          </Stack>
          <TextField
            fullWidth
            variant="outlined"
            type="text"
            value={contact?.contact?.message ?? ""}
            multiline
            rows={6}
            sx={{ mb: "20px" }}
            slotProps={{
              htmlInput: {
                readOnly: true,
                textAlign: "justify",
              },
            }}
          />
        </Grid>
      </Grid>
    </DialogContent>
  );
};

export default ShowContact;

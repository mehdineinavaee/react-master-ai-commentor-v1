import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { Fade } from "react-awesome-reveal";
import ContactContext from "../../context/ContactContext";
import NotificationsContext from "../../context/NotificationsContext";
import ContactMenu from "./ContactMenu";
import {
  Button,
  Card,
  CardHeader,
  CardContent,
  CardActionArea,
  Stack,
  CardActions,
} from "@mui/material";
import ContactInfoLoading from "./ContactInfoLoading";
import ContactInfo from "./ContactInfo";

const ContactPost = ({ contact }) => {
  const { contacts } = useContext(ContactContext);
  const { markAsRead } = useContext(NotificationsContext);
  const navigate = useNavigate();

  const handleShowClick = async () => {
    await markAsRead(contact?.notification_id);
    navigate(`/admin/contacts/${contact?.id}`);
  };

  return (
    <Fade>
      <Card sx={{ marginBottom: "30px" }}>
        <CardHeader
          action={contacts?.loading ? null : <ContactMenu contact={contact} />}
        />
        <CardActionArea>
          {contacts?.loading ? (
            <CardContent>
              <Fade direction="up" triggerOnce={true}>
                <Stack direction="column" spacing={2}>
                  <ContactInfoLoading
                    titleWidth="60%"
                    titleHeight={20}
                    valueWidth="20%"
                    valueHeight={20}
                  />
                  <ContactInfoLoading
                    titleWidth="20%"
                    titleHeight={20}
                    valueWidth="30%"
                    valueHeight={20}
                  />
                  <ContactInfoLoading
                    titleWidth="30%"
                    titleHeight={20}
                    valueWidth="60%"
                    valueHeight={20}
                  />
                </Stack>
              </Fade>
            </CardContent>
          ) : (
            <CardContent>
              <Fade direction="up" triggerOnce={true}>
                <Stack direction="column" spacing={2}>
                  <ContactInfo title={full_name} value={contact?.full_name} />
                  <ContactInfo title={email} value={contact?.email} />
                  <ContactInfo title={subject} value={contact?.subject} />
                </Stack>
              </Fade>
            </CardContent>
          )}
        </CardActionArea>
        <CardActions sx={{ justifyContent: "flex-end" }}>
          <Button
            size="small"
            color="primary"
            variant="contained"
            onClick={handleShowClick}
          >
            نمایش
          </Button>
        </CardActions>
      </Card>
    </Fade>
  );
};

export default ContactPost;

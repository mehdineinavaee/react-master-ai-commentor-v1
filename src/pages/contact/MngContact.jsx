import { useContext, useEffect } from "react";
import ContactContext from "../../context/ContactContext";
import ContactPost from "./ContactPost";
import { Box, Pagination } from "@mui/material";

const MngContact = () => {
  const { getContacts, contacts, setContacts } = useContext(ContactContext);

  useEffect(() => {
    getContacts();
    // eslint-disable-next-line
  }, [contacts?.pagination?.page]);

  return (
    <Box>
      {contacts?.contacts?.map((contact, index) => (
        <ContactPost key={index} contact={contact} />
      ))}
      <Box sx={{ justifyContent: "center", display: "flex" }}>
        {contacts?.pagination?.lastPage !== 1 && (
          <Pagination
            count={contacts?.pagination?.lastPage}
            onChange={(e, value) =>
              setContacts((prev) => ({
                ...prev,
                pagination: {
                  ...prev.pagination,
                  page: value,
                },
              }))
            }
          />
        )}
      </Box>
    </Box>
  );
};

export default MngContact;

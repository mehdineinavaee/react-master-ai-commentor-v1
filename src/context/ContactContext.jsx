import { createContext, useContext, useState } from "react";
import useServices from "./../utils/useServices";
import SettingsContext from "./SettingsContext";

const ContactContext = createContext();
ContactContext.displayName = "ContactContext";

export default ContactContext;

export const ContactContextProvider = (props) => {
  const { postMethodByPageId, getMethod } = useServices();
  const { settings } = useContext(SettingsContext);

  const [contacts, setContacts] = useState({
    loading: false,
    data: [],
    status: 0,
    pagination: {
      page: 1,
      rows: 10,
      from: 0,
      to: 0,
      total: 0,
      lastPage: 1,
    },
  });

  const [contact, setContact] = useState({
    loading: false,
    contact: [],
    status: 0,
  });

  const [selectedRow, setSelectedRow] = useState("");

  async function getContacts() {
    setContacts((prev) => ({ ...prev, loading: true }));

    try {
      const obj = {
        page: contacts.pagination.page,
        rows: settings?.settings?.contact_rows ?? contacts.pagination.rows,
      };

      const response = await postMethodByPageId("/contacts/list", obj);
      const data = await response?.data;
      const status = response?.status ?? 0; // اگر response undefined بود، 0 ذخیره می‌شود
      setContacts((prev) => ({ ...prev, status }));

      if (status >= 200 && status <= 206) {
        setContacts((prev) => ({
          ...prev,
          data: data?.contacts,
          pagination: {
            ...prev.pagination,
            from: data.from ?? 0,
            to: data.to ?? 0,
            total: data.total,
            lastPage: data.last_page,
          },
        }));
      }
    } catch (ex) {
      console.error(ex);
    } finally {
      setContacts((prev) => ({ ...prev, loading: false }));
    }
  }

  async function getContactById(contactId) {
    setContact((prev) => ({ ...prev, loading: true }));

    try {
      const response = await getMethod("/contacts/" + contactId);
      const data = await response?.data;
      const status = response?.status ?? 0; // اگر response undefined بود، 0 ذخیره می‌شود
      setContact((prev) => ({ ...prev, status }));

      if (status >= 200 && status <= 206) {
        setContact((prev) => ({
          ...prev,
          data: data?.contact,
        }));
      }
    } catch (ex) {
      console.error(ex);
    } finally {
      setContact((prev) => ({ ...prev, loading: false }));
    }
  }

  const contextData = {
    contacts,
    setContacts,
    contact,
    setContact,
    selectedRow,
    setSelectedRow,
    getContacts,
    getContactById,
  };

  return (
    <ContactContext.Provider value={contextData}>
      {props.children}
    </ContactContext.Provider>
  );
};

import { createContext, useState } from "react";
import useServices from "../utils/useServices";

const FaqsContext = createContext(null);
FaqsContext.displayName = "FaqsContext";

export default FaqsContext;

export const FaqsContextProvider = ({ children }) => {
  const { postMethodByPageId, getMethod } = useServices();

  const [faqs, setFaqs] = useState({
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

  const [selectedRow, setSelectedRow] = useState("");

  async function getFaqs() {
    setFaqs((prev) => ({ ...prev, loading: true }));

    try {
      const response = await getMethod("/faqs");
      const data = await response?.data;
      const status = response?.status ?? 0; // اگر response undefined بود، 0 ذخیره می‌شود
      setFaqs((prev) => ({ ...prev, status }));

      if (status >= 200 && status <= 206) {
        setFaqs((prev) => ({
          ...prev,
          data: data?.faqs,
        }));
      }
    } catch (ex) {
      console.error("Failed to fetch all FAQs", ex);
    } finally {
      setFaqs((prev) => ({ ...prev, loading: false }));
    }
  }

  async function getFaqsPaginated() {
    setFaqs((prev) => ({ ...prev, loading: true }));

    try {
      const obj = {
        page: faqs?.pagination?.page,
        rows: faqs?.pagination?.rows,
      };

      const response = await postMethodByPageId("/faqs/list", obj);
      const data = await response?.data;
      const status = response?.status ?? 0; // اگر response undefined بود، 0 ذخیره می‌شود
      setFaqs((prev) => ({ ...prev, status }));

      if (status >= 200 && status <= 206) {
        setFaqs((prev) => ({
          ...prev,
          faqs: data.data,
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
      console.error("Failed to fetch paginated FAQs", ex);
    } finally {
      setFaqs((prev) => ({ ...prev, loading: false }));
    }
  }

  const contextData = {
    faqs,
    setFaqs,
    selectedRow,
    setSelectedRow,
    getFaqs,
    getFaqsPaginated,
  };

  return (
    <FaqsContext.Provider value={contextData}>{children}</FaqsContext.Provider>
  );
};

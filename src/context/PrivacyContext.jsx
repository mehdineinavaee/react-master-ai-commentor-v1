import { createContext, useState } from "react";
import useServices from "../utils/useServices";

const PrivacyContext = createContext(null);
PrivacyContext.displayName = "PrivacyContext";

export default PrivacyContext;

export const PrivacyContextProvider = ({ children }) => {
  const { postMethodByPageId, getMethod } = useServices();

  const [privacies, setPrivacies] = useState({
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

  async function getPrivacies() {
    setPrivacies((prev) => ({ ...prev, loading: true }));

    try {
      const response = await getMethod("/privacies");
      const data = await response?.data;
      const status = response?.status ?? 0; // اگر response undefined بود، 0 ذخیره می‌شود
      setPrivacies((prev) => ({ ...prev, status }));

      if (status >= 200 && status <= 206) {
        setPrivacies((prev) => ({ ...prev, data: data?.privacies }));
      }
    } catch (ex) {
      console.error(ex);
    } finally {
      setPrivacies((prev) => ({ ...prev, loading: false }));
    }
  }

  async function getPrivaciesPaginated() {
    setPrivacies((prev) => ({ ...prev, loading: true }));

    try {
      const obj = {
        page: privacies?.pagination?.page,
        rows: privacies?.pagination?.rows,
      };

      const response = await postMethodByPageId("/privacies/list", obj);
      const data = await response?.data;
      const status = response?.status ?? 0; // اگر response undefined بود، 0 ذخیره می‌شود
      setPrivacies((prev) => ({ ...prev, status }));

      if (status >= 200 && status <= 206) {
        setPrivacies((prev) => ({
          ...prev,
          data: data?.privacies,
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
      setPrivacies((prev) => ({ ...prev, loading: false }));
    }
  }

  const contextData = {
    privacies,
    setPrivacies,
    getPrivacies,
    getPrivaciesPaginated,
  };

  return (
    <PrivacyContext.Provider value={contextData}>
      {children}
    </PrivacyContext.Provider>
  );
};

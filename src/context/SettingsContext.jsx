import { createContext, useState } from "react";
import useServices from "../utils/useServices";

const SettingsContext = createContext();
SettingsContext.displayName = "SettingsContext";

export default SettingsContext;

export const SettingsContextProvider = (props) => {
  const { getMethod } = useServices();
  const baseImageUrl = "/storage/settings/";
  const baseVideoUrl = "/storage/settings/";

  const [settings, setSettings] = useState({
    loading: false,
    data: [],
    status: 0,
  });

  const [statistics, setStatistics] = useState({
    loading: false,
    status: 0,

    users_count: 0,
    users_currentMonth: [],
    users_previousMonth: [],
    users_totalCurrentMonth: 0,
    users_totalPreviousMonth: 0,
  });

  async function getSettings() {
    setSettings((prev) => ({ ...prev, loading: true }));

    try {
      const response = await getMethod("/settings");
      const data = await response?.data;
      const status = response?.status ?? 0; // اگر response undefined بود، 0 ذخیره می‌شود
      setSettings((prev) => ({ ...prev, status }));

      if (status >= 200 && status <= 206) {
        setSettings((prev) => ({ ...prev, data: data?.settings }));
      }
    } catch (ex) {
      console.error(ex);
    } finally {
      setSettings((prev) => ({ ...prev, loading: false }));
    }
  }

  async function getStatistics() {
    setStatistics((prev) => ({ ...prev, loading: true }));

    try {
      const response = await getMethod("/statistics");
      const data = await response?.data;
      const status = response?.status ?? 0; // اگر response undefined بود، 0 ذخیره می‌شود
      setStatistics((prev) => ({ ...prev, status }));

      if (status >= 200 && status <= 206) {
        setStatistics((prev) => ({
          ...prev,
          users_count: data.users_count,
          users_currentMonth: data.users_currentMonth,
          users_previousMonth: data.users_previousMonth,
          users_totalCurrentMonth: data.users_totalCurrentMonth,
          users_totalPreviousMonth: data.users_totalPreviousMonth,
        }));
      }
    } catch (ex) {
      console.error(ex);
    } finally {
      setStatistics((prev) => ({ ...prev, loading: false }));
    }
  }

  return (
    <SettingsContext.Provider
      value={{
        baseImageUrl,
        baseVideoUrl,
        settings,
        setSettings,
        statistics,
        setStatistics,
        getSettings,
        getStatistics,
      }}
    >
      {props.children}
    </SettingsContext.Provider>
  );
};

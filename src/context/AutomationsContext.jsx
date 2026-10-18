import { createContext, useState } from "react";
import useServices from "../utils/useServices";

const AutomationsContext = createContext(null);
AutomationsContext.displayName = "AutomationsContext";

export default AutomationsContext;

export const AutomationsContextProvider = ({ children }) => {
  const { getMethod, postMethod, patchMethod, putMethod, deleteMethod } =
    useServices();

  const [automations, setAutomations] = useState({
    loading: false,
    data: [],
    status: 0,
    pagination: {
      page: 1,
      rows: 15,
      from: 0,
      to: 0,
      total: 0,
      lastPage: 1,
    },
  });

  const [automationRules, setAutomationRules] = useState({
    loading: false,
    data: [],
    status: 0,
    pagination: {
      page: 1,
      rows: 15,
      from: 0,
      to: 0,
      total: 0,
      lastPage: 1,
    },
  });

  async function getAutomations(filters = {}) {
    setAutomations((prev) => ({ ...prev, loading: true }));

    try {
      const params = new URLSearchParams();

      if (filters?.type) {
        params.append("type", filters.type);
      }

      if (filters?.account_id) {
        params.append("account_id", filters.account_id);
      }

      if (filters?.search) {
        params.append("search", filters.search);
      }

      const query = params.toString();

      const response = await getMethod(
        `/automations${query ? `?${query}` : ""}`,
      );

      const data = await response?.data;
      const status = response?.status ?? 0;
      setAutomations((prev) => ({ ...prev, status }));

      if (status >= 200 && status <= 206) {
        setAutomations((prev) => ({
          ...prev,
          data: data?.data?.data ?? data?.data ?? [],
          pagination: {
            ...prev.pagination,
            from: data?.data?.from ?? 0,
            to: data?.data?.to ?? 0,
            total: data?.data?.total ?? 0,
            lastPage: data?.data?.last_page ?? 1,
          },
        }));
      }
    } catch (ex) {
      console.error("Failed to fetch automations", ex);
    } finally {
      setAutomations((prev) => ({ ...prev, loading: false }));
    }
  }

  async function createAutomation(obj) {
    const response = await postMethod("/automations", obj);

    const status = response?.status ?? 0;

    if (status >= 200 && status <= 206) {
      getAutomations();
    }

    return response;
  }

  async function updateAutomation(id, obj) {
    const response = await putMethod(`/automations/${id}`, obj);

    const status = response?.status ?? 0;

    if (status >= 200 && status <= 206) {
      getAutomations();
    }

    return response;
  }

  async function toggleAutomation(id) {
    const response = await patchMethod(`/automations/${id}/toggle`);

    const status = response?.status ?? 0;

    if (status >= 200 && status <= 206) {
      const updated = response?.data?.data;

      setAutomations((prev) => ({
        ...prev,
        data: prev.data.map((item) =>
          item?.id === updated?.id
            ? { ...item, is_active: updated?.is_active }
            : item,
        ),
      }));
    }

    return response;
  }

  async function deleteAutomation(id) {
    const response = await deleteMethod(`/automations/${id}`);

    const status = response?.status ?? 0;

    if (status >= 200 && status <= 206) {
      setAutomations((prev) => ({
        ...prev,
        data: prev.data.filter((item) => item?.id !== id),
        pagination: {
          ...prev.pagination,
          total: Math.max(0, prev.pagination.total - 1),
        },
      }));
    }

    return response;
  }

  async function getAutomationRules(filters = {}) {
    setAutomationRules((prev) => ({ ...prev, loading: true }));

    try {
      const params = new URLSearchParams();

      if (filters?.scope) {
        params.append("scope", filters.scope);
      }

      if (filters?.automation_id) {
        params.append("automation_id", filters.automation_id);
      }

      if (filters?.account_id) {
        params.append("account_id", filters.account_id);
      }

      if (filters?.search) {
        params.append("search", filters.search);
      }

      const query = params.toString();

      const response = await getMethod(
        `/automation-rules${query ? `?${query}` : ""}`,
      );

      const data = await response?.data;
      const status = response?.status ?? 0;
      setAutomationRules((prev) => ({ ...prev, status }));

      if (status >= 200 && status <= 206) {
        setAutomationRules((prev) => ({
          ...prev,
          data: data?.data?.data ?? data?.data ?? [],
          pagination: {
            ...prev.pagination,
            from: data?.data?.from ?? 0,
            to: data?.data?.to ?? 0,
            total: data?.data?.total ?? 0,
            lastPage: data?.data?.last_page ?? 1,
          },
        }));
      }
    } catch (ex) {
      console.error("Failed to fetch automation rules", ex);
    } finally {
      setAutomationRules((prev) => ({ ...prev, loading: false }));
    }
  }

  async function createAutomationRule(obj) {
    const response = await postMethod("/automation-rules", obj);

    const status = response?.status ?? 0;

    if (status >= 200 && status <= 206) {
      getAutomationRules(
        obj?.scope ? { scope: obj.scope } : {},
      );
    }

    return response;
  }

  async function updateAutomationRule(id, obj) {
    const response = await putMethod(`/automation-rules/${id}`, obj);

    const status = response?.status ?? 0;

    if (status >= 200 && status <= 206) {
      getAutomationRules(
        obj?.scope ? { scope: obj.scope } : {},
      );
    }

    return response;
  }

  async function toggleAutomationRule(id) {
    const response = await patchMethod(`/automation-rules/${id}/toggle`);

    const status = response?.status ?? 0;

    if (status >= 200 && status <= 206) {
      const updated = response?.data?.data;

      setAutomationRules((prev) => ({
        ...prev,
        data: prev.data.map((item) =>
          item?.id === updated?.id
            ? { ...item, is_active: updated?.is_active }
            : item,
        ),
      }));
    }

    return response;
  }

  async function deleteAutomationRule(id) {
    const response = await deleteMethod(`/automation-rules/${id}`);

    const status = response?.status ?? 0;

    if (status >= 200 && status <= 206) {
      setAutomationRules((prev) => ({
        ...prev,
        data: prev.data.filter((item) => item?.id !== id),
        pagination: {
          ...prev.pagination,
          total: Math.max(0, prev.pagination.total - 1),
        },
      }));
    }

    return response;
  }

  const contextData = {
    automations,
    setAutomations,
    getAutomations,
    createAutomation,
    updateAutomation,
    toggleAutomation,
    deleteAutomation,

    automationRules,
    setAutomationRules,
    getAutomationRules,
    createAutomationRule,
    updateAutomationRule,
    toggleAutomationRule,
    deleteAutomationRule,
  };

  return (
    <AutomationsContext.Provider value={contextData}>
      {children}
    </AutomationsContext.Provider>
  );
};

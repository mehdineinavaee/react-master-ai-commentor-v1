import { useCallback, useContext, useMemo } from "react";

import useAxios from "./useAxios";
import ProgressBarContext from "../context/ProgressBarContext";

const useServices = () => {
  const http = useAxios();

  const { setProgress } = useContext(ProgressBarContext);

  // ==================================================
  // GET
  // ==================================================

  const getMethod = useCallback(
    async (resourceName) => {
      try {
        return await http.get(resourceName);
      } catch (error) {
        console.error("Error in getMethod:", error);

        throw error;
      }
    },
    [http],
  );

  // ==================================================
  // POST With Page
  // ==================================================

  const postMethodByPageId = useCallback(
    async (resourceName, obj) => {
      try {
        return await http.post(`${resourceName}?page=${obj.page}`, obj);
      } catch (error) {
        console.error("Error in postMethodByPageId:", error);

        throw error;
      }
    },
    [http],
  );

  // ==================================================
  // POST
  // ==================================================

  const postMethod = useCallback(
    async (resourceName, obj) => {
      try {
        return await http.post(resourceName, obj);
      } catch (error) {
        console.error("Error in postMethod:", error);

        throw error;
      }
    },
    [http],
  );

  // ==================================================
  // Upload POST
  // ==================================================

  const uploadPostMethod = useCallback(
    async (resourceName, formData) => {
      try {
        return await http.post(resourceName, formData, {
          onUploadProgress: (progressEvent) => {
            if (!progressEvent.total) {
              return;
            }

            const percentCompleted = Math.round(
              (progressEvent.loaded / progressEvent.total) * 100,
            );

            setProgress(percentCompleted);

            if (percentCompleted === 100) {
              setProgress(0);
            }
          },
        });
      } catch (error) {
        console.error("Error in uploadPostMethod:", error);

        throw error;
      }
    },
    [http, setProgress],
  );

  // ==================================================
  // PUT
  // ==================================================

  const putMethod = useCallback(
    async (resourceName, obj) => {
      try {
        return await http.put(resourceName, obj);
      } catch (error) {
        console.error("Error in putMethod:", error);

        throw error;
      }
    },
    [http],
  );

  // ==================================================
  // PATCH
  // ==================================================

  const patchMethod = useCallback(
    async (resourceName, obj) => {
      try {
        return await http.patch(resourceName, obj);
      } catch (error) {
        console.error("Error in patchMethod:", error);

        throw error;
      }
    },
    [http],
  );

  // ==================================================
  // PUT Without Object
  // ==================================================

  const putMethodWithoutObj = useCallback(
    async (resourceName) => {
      try {
        return await http.put(resourceName);
      } catch (error) {
        console.error("Error in putMethodWithoutObj:", error);

        throw error;
      }
    },
    [http],
  );

  // ==================================================
  // DELETE
  // ==================================================

  const deleteMethod = useCallback(
    async (resourceName, id) => {
      try {
        return await http.delete(`${resourceName}/${id}`);
      } catch (error) {
        console.error("Error in deleteMethod:", error);

        throw error;
      }
    },
    [http],
  );

  // ==================================================
  // DOWNLOAD
  // ==================================================

  const downloadMethod = useCallback(
    async (resourceName, fileName, mimeType = "application/octet-stream") => {
      try {
        const response = await http.get(resourceName, {
          responseType: "blob",
        });

        const blob = new Blob([response.data], {
          type: mimeType,
        });

        const url = window.URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = fileName;

        document.body.appendChild(link);

        link.click();

        document.body.removeChild(link);

        window.URL.revokeObjectURL(url);
      } catch (error) {
        console.error("Error in downloadMethod:", error);

        throw error;
      }
    },
    [http],
  );

  // ==================================================
  // Return Services
  // ==================================================

  return useMemo(
    () => ({
      getMethod,
      postMethodByPageId,
      postMethod,
      patchMethod,
      uploadPostMethod,
      putMethod,
      putMethodWithoutObj,
      deleteMethod,
      downloadMethod,
    }),
    [
      getMethod,
      postMethodByPageId,
      postMethod,
      patchMethod,
      uploadPostMethod,
      putMethod,
      putMethodWithoutObj,
      deleteMethod,
      downloadMethod,
    ],
  );
};

export default useServices;

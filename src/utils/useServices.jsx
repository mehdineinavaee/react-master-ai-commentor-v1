import { useContext } from "react";
import useAxios from "./useAxios";
import ProgressBarContext from "../context/ProgressBarContext";

const useServices = () => {
  const http = useAxios();
  const { setProgress } = useContext(ProgressBarContext);

  async function getMethod(resourceName) {
    try {
      const response = await http.get(resourceName);
      return response;
    } catch (error) {
      console.error("Error in getMethod:", error);
      throw error;
    }
  }

  async function postMethodByPageId(resourceName, obj) {
    try {
      const response = await http.post(
        resourceName + "?page=" + obj.page,
        obj
      );
      return response;
    } catch (error) {
      console.error("Error in postMethodByPageId:", error);
      throw error;
    }
  }

  async function postMethod(resourceName, obj) {
    try {
      const response = await http.post(resourceName, obj);
      return response;
    } catch (error) {
      console.error("Error in postMethod:", error);
      throw error;
    }
  }

  async function uploadPostMethod(resourceName, formData) {
    try {
      const response = await http.post(resourceName, formData, {
        // headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: function (progressEvent) {
          if (!progressEvent.total) return; // جلوگیری از خطای تقسیم بر صفر
          const percentCompleted = Math.round(
            (progressEvent.loaded / progressEvent.total) * 100
          );
          setProgress(percentCompleted);
          // console.log("Upload Progress:", percentCompleted + "%");
          // به تب Network برو
          // بالای صفحه از منوی کشویی، حالت “Slow 3G” یا “Fast 3G” را انتخاب کن
          if (percentCompleted === 100) {
            setProgress(0);
          }
        },
      });
      return response;
    } catch (error) {
      console.error("Error in uploadPostMethod:", error);
      throw error;
    }
  }

  // An ID must be in resourceName
  async function putMethod(resourceName, obj) {
    try {
      const response = await http.put(resourceName, obj);
      return response;
    } catch (error) {
      console.error("Error in putMethod:", error);
      throw error;
    }
  }

  // An ID must be in resourceName
  async function patchMethod(resourceName, obj) {
    try {
      const response = await http.patch(resourceName, obj);
      return response;
    } catch (error) {
      console.error("Error in patchMethod:", error);
      throw error;
    }
  }

  async function putMethodWithoutObj(resourceName) {
    try {
      const response = await http.put(resourceName);
      return response;
    } catch (error) {
      console.error("Error in putMethod:", error);
      throw error;
    }
  }

  async function deleteMethod(resourceName, id) {
    try {
      const response = await http.delete(resourceName + "/" + id);
      return response;
    } catch (error) {
      console.error("Error in deleteMethod:", error);
      throw error;
    }
  }

  async function downloadMethod(
    resourceName,
    fileName,
    mimeType = "application/octet-stream"
  ) {
    try {
      const response = await http.get(resourceName, {
        responseType: "blob",
      });

      // ساخت Blob با نوع MIME
      const blob = new Blob([response.data], { type: mimeType });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      link.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error in downloadMethod:", error);
      throw error;
    }
  }

  return {
    getMethod,
    postMethodByPageId,
    postMethod,
    patchMethod,
    uploadPostMethod,
    putMethod,
    putMethodWithoutObj,
    deleteMethod,
    downloadMethod,
  };
};

export default useServices;

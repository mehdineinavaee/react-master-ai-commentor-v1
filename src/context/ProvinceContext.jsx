import { createContext, useCallback, useRef, useState } from "react";

import useServices from "../utils/useServices";

const ProvinceContext = createContext(null);
ProvinceContext.displayName = "ProvinceContext";

export default ProvinceContext;

export const ProvinceContextProvider = ({ children }) => {
  const { getMethod } = useServices();

  const [allProvinces, setAllProvinces] = useState({
    loading: false,
    data: [],
    status: 0,
  });

  // =========================================================
  // Cache / Request Guard
  // =========================================================

  const provincesLoadedRef = useRef(false);
  const provincesRequestRef = useRef(null);

  // =========================================================
  // Get All Provinces
  // =========================================================

  const getAllProvinces = useCallback(async () => {
    /*
     * اگر استان‌ها قبلاً با موفقیت دریافت شده‌اند،
     * درخواست جدید ارسال نکن.
     */
    if (provincesLoadedRef.current) {
      return;
    }

    /*
     * اگر درخواست قبلی هنوز در حال اجراست،
     * درخواست جدید ایجاد نکن.
     *
     * این قسمت مخصوصاً جلوی درخواست تکراری
     * React StrictMode را می‌گیرد.
     */
    if (provincesRequestRef.current) {
      return provincesRequestRef.current;
    }

    setAllProvinces((prev) => ({
      ...prev,
      loading: true,
    }));

    const request = (async () => {
      try {
        const response = await getMethod("/provinces");

        const data = response?.data;
        const status = response?.status ?? 0;

        if (status >= 200 && status <= 206) {
          const provinces = data?.provinces ?? [];

          setAllProvinces({
            loading: false,
            data: provinces,
            status,
          });

          /*
           * فقط بعد از موفقیت، cache را معتبر کن.
           */
          provincesLoadedRef.current = true;
        } else {
          setAllProvinces((prev) => ({
            ...prev,
            loading: false,
            status,
          }));
        }
      } catch (ex) {
        console.error("Error in getAllProvinces:", ex);

        /*
         * در صورت خطا loaded را true نمی‌کنیم
         * تا درخواست بعدی بتواند دوباره تلاش کند.
         */
        setAllProvinces((prev) => ({
          ...prev,
          loading: false,
        }));
      } finally {
        provincesRequestRef.current = null;
      }
    })();

    provincesRequestRef.current = request;

    return request;
  }, [getMethod]);

  // =========================================================
  // Context
  // =========================================================

  const contextData = {
    allProvinces,
    getAllProvinces,
  };

  return (
    <ProvinceContext.Provider value={contextData}>
      {children}
    </ProvinceContext.Provider>
  );
};

import { createContext, useState } from "react";
import useServices from "../utils/useServices";

const ProvinceContext = createContext(null);
ProvinceContext.displayName = "ProvinceContext";

export default ProvinceContext;

export const ProvinceContextProvider = ({ children }) => {
    const { getMethod } = useServices();

    const [allProvinces, setAllProvinces] = useState({
        loading: false,
        allProvinces: [],
        status: 0,
    });

    async function getAllProvinces() {
        setAllProvinces(prev => ({ ...prev, loading: true }));

        try {
            const response = await getMethod("/provinces");
            const data = await response?.data;
            const status = response?.status ?? 0; // اگر response undefined بود، 0 ذخیره می‌شود
            setAllProvinces(prev => ({ ...prev, status }));

            if (status >= 200 && status <= 206) {
                setAllProvinces(prev => ({ ...prev, allProvinces: data, status: response?.status }));
            }
        } catch (ex) {
            console.error(ex);
        } finally {
            setAllProvinces(prev => ({ ...prev, loading: false }));
        }
    }

    const contextData = {
        allProvinces, setAllProvinces,
        getAllProvinces
    };

    return (
        <ProvinceContext.Provider value={contextData}>
            {children}
        </ProvinceContext.Provider>
    );
}

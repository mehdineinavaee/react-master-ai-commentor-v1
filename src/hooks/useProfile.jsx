import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import AuthContext from "../context/AuthContext";
import UsersContext from "../context/UsersContext";
import ProvinceContext from "../context/ProvinceContext";

import { useSnackbarContext } from "../context/SnackbarContext";

import useServices from "../utils/useServices";
import { handleValidationErrors } from "../errors/HandleValidationErrors";

import { persian2english } from "../components/ConvertDigits";

const useProfile = () => {
  // =========================================================
  // Context
  // =========================================================

  const { user, updateUser, currentRole } = useContext(AuthContext);

  const { baseProfileUrl } = useContext(UsersContext);

  const { getAllProvinces, allProvinces } = useContext(ProvinceContext);

  const { getMethod, postMethod, uploadPostMethod } = useServices();

  const { handleOpenSnackbar } = useSnackbarContext();

  // =========================================================
  // Refs
  // =========================================================

  const fileInputRef = useRef(null);

  // =========================================================
  // Form State
  // =========================================================

  const [firstName, setFirstName] = useState("");
  const [firstNameError, setFirstNameError] = useState("");

  const [lastName, setLastName] = useState("");
  const [lastNameError, setLastNameError] = useState("");

  const [province, setProvince] = useState("");
  const [provinceError, setProvinceError] = useState("");

  const [cities, setCities] = useState([]);
  const [citiesLoading, setCitiesLoading] = useState(false);

  const [city, setCity] = useState("");
  const [cityError, setCityError] = useState("");

  const [address, setAddress] = useState("");
  const [addressError, setAddressError] = useState("");

  const [zipCode, setZipCode] = useState("");
  const [zipCodeError, setZipCodeError] = useState("");

  // =========================================================
  // Loading
  // =========================================================

  const [isUpdating, setIsUpdating] = useState(false);
  const [isUploadingProfile, setIsUploadingProfile] = useState(false);

  // =========================================================
  // Image / Crop
  // =========================================================

  const [preview, setPreview] = useState(null);
  const [cropOpen, setCropOpen] = useState(false);

  const [crop, setCrop] = useState({
    x: 0,
    y: 0,
  });

  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  // =========================================================
  // Fill Form
  // =========================================================

  const fillProfileItems = useCallback(() => {
    const profile = user?.profile;

    setFirstName(user?.first_name ?? "");
    setLastName(user?.last_name ?? "");

    setProvince(profile?.province_id ?? "");
    setCity(profile?.city_id ?? "");

    setAddress(profile?.address ?? "");
    setZipCode(profile?.zip_code ?? "");

    setFirstNameError("");
    setLastNameError("");
    setProvinceError("");
    setCityError("");
    setAddressError("");
    setZipCodeError("");
  }, [user]);

  // =========================================================
  // Initial Data
  // =========================================================

  useEffect(() => {
    getAllProvinces();
  }, [getAllProvinces]);

  useEffect(() => {
    if (!user) return;

    fillProfileItems();
  }, [user, fillProfileItems]);

  // =========================================================
  // Cities
  // =========================================================

  useEffect(() => {
    let cancelled = false;

    const loadCities = async () => {
      if (!province) {
        setCities([]);
        setCity("");
        setCitiesLoading(false);
        return;
      }

      setCitiesLoading(true);

      try {
        const { data } = await getMethod(`/provinces/${province}/cities`);

        if (cancelled) return;

        const provinceCities = Array.isArray(data?.cities) ? data.cities : [];

        setCities(provinceCities);

        const currentCityExists = provinceCities.some(
          (item) => String(item.id) === String(city),
        );

        if (currentCityExists) {
          return;
        }

        const capitalCityId = data?.capital?.id;

        const capitalExists = provinceCities.some(
          (item) => String(item.id) === String(capitalCityId),
        );

        setCity(capitalExists ? capitalCityId : "");
      } catch (error) {
        console.error("Error loading cities:", error);

        if (!cancelled) {
          setCities([]);
          setCity("");
        }
      } finally {
        if (!cancelled) {
          setCitiesLoading(false);
        }
      }
    };

    loadCities();

    return () => {
      cancelled = true;
    };
  }, [province, getMethod]);

  // =========================================================
  // Form Handlers
  // =========================================================

  const handleFirstNameChange = useCallback((event) => {
    const value = event.target.value;

    const persianLettersOnly = /^[\u0600-\u06FF\s]*$/;

    if (!persianLettersOnly.test(value)) return;

    setFirstName(value);

    setFirstNameError(value.length === 0 ? "تکمیل گزینه نام الزامی است" : "");
  }, []);

  const handleLastNameChange = useCallback((event) => {
    const value = event.target.value;

    const persianLettersOnly = /^[\u0600-\u06FF\s]*$/;

    if (!persianLettersOnly.test(value)) return;

    setLastName(value);

    setLastNameError(
      value.length === 0 ? "تکمیل گزینه نام خانوادگی الزامی است" : "",
    );
  }, []);

  const handleProvinceChange = useCallback((event) => {
    const value = event.target.value;

    setProvince(value);
    setCity("");

    setProvinceError(!value ? "تکمیل گزینه استان الزامی است" : "");
    setCityError("");
  }, []);

  const handleCityChange = useCallback((event) => {
    const value = event.target.value;

    setCity(value);

    setCityError(!value ? "تکمیل گزینه شهر الزامی است" : "");
  }, []);

  const handleAddressChange = useCallback((event) => {
    const value = event.target.value;

    setAddress(value);

    setAddressError(!value ? "تکمیل گزینه آدرس الزامی است" : "");
  }, []);

  const handleZipCodeChange = useCallback((event) => {
    const value = persian2english(event.target.value);

    setZipCode(value);

    setZipCodeError(!value ? "تکمیل گزینه کد پستی الزامی است" : "");
  }, []);

  // =========================================================
  // Current Profile Image
  // =========================================================

  const currentProfileImage = user?.profile?.image?.trim() || null;

  // =========================================================
  // Profile Completion
  // =========================================================

  const profileCompletion = useMemo(() => {
    const fields = [
      firstName,
      lastName,
      province,
      city,
      address,
      zipCode.length === 10,
      currentProfileImage,
    ];

    const completed = fields.filter(Boolean).length;

    return Math.round((completed / fields.length) * 100);
  }, [
    firstName,
    lastName,
    province,
    city,
    address,
    zipCode,
    currentProfileImage,
  ]);

  // =========================================================
  // File Picker
  // =========================================================

  const handleOpenFilePicker = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleImageSelect = useCallback(
    (event) => {
      const file = event.target.files?.[0];

      if (!file) return;

      if (!file.type.startsWith("image/")) {
        handleOpenSnackbar({
          severity: "error",
          message: "لطفاً یک فایل تصویری انتخاب کنید",
        });

        event.target.value = null;

        return;
      }

      const reader = new FileReader();

      reader.onloadend = () => {
        setPreview(reader.result);

        setCrop({
          x: 0,
          y: 0,
        });

        setZoom(1);
        setCroppedAreaPixels(null);
        setCropOpen(true);
      };

      reader.readAsDataURL(file);
    },
    [handleOpenSnackbar],
  );

  // =========================================================
  // Crop
  // =========================================================

  const handleCropChange = useCallback((value) => {
    setCrop(value);
  }, []);

  const handleZoomChange = useCallback((value) => {
    setZoom(value);
  }, []);

  const handleCropComplete = useCallback((_, croppedAreaPixelsValue) => {
    setCroppedAreaPixels(croppedAreaPixelsValue);
  }, []);

  const handleCloseCropper = useCallback(() => {
    if (isUploadingProfile) return;

    setCropOpen(false);
    setPreview(null);

    setCrop({
      x: 0,
      y: 0,
    });

    setZoom(1);
    setCroppedAreaPixels(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = null;
    }
  }, [isUploadingProfile]);

  // =========================================================
  // Profile Image Upload
  // =========================================================

  const handleProfileUpload = useCallback(
    async (croppedImageBlob) => {
      if (!croppedImageBlob) return;

      setIsUploadingProfile(true);

      try {
        const formData = new FormData();

        formData.append("image", croppedImageBlob, "profile.jpg");

        const { data: response } = await uploadPostMethod(
          "/profile/image",
          formData,
        );

        if (!response?.user) {
          throw new Error("اطلاعات کاربر در پاسخ سرور وجود ندارد.");
        }

        updateUser(response.user);

        handleOpenSnackbar({
          message: "تصویر پروفایل با موفقیت تغییر کرد",
        });

        handleCloseCropper();
      } catch (error) {
        console.error(error);

        handleOpenSnackbar({
          severity: "error",
          message:
            error?.response?.data?.message || "خطا در تغییر تصویر پروفایل",
        });
      } finally {
        setIsUploadingProfile(false);
      }
    },
    [uploadPostMethod, updateUser, handleOpenSnackbar, handleCloseCropper],
  );

  // =========================================================
  // Update Profile
  // =========================================================

  const handleUpdate = useCallback(async () => {
    setIsUpdating(true);

    try {
      const payload = {
        first_name: firstName,
        last_name: lastName,
        province_id: province,
        city_id: city,
        address,
        zip_code: zipCode,
      };

      const { data: response } = await postMethod("/users/update", payload);

      if (!response?.user) {
        throw new Error("اطلاعات کاربر در پاسخ سرور وجود ندارد.");
      }

      updateUser(response.user);

      handleOpenSnackbar({
        message: "مشخصات کاربر با موفقیت ثبت شد",
      });
    } catch (error) {
      if (error?.response?.status === 422) {
        const errors = error?.response?.data?.errors || {};

        const errorMapping = {
          first_name: setFirstNameError,
          last_name: setLastNameError,
          province_id: setProvinceError,
          city_id: setCityError,
          address: setAddressError,
          zip_code: setZipCodeError,
        };

        handleValidationErrors(errors, errorMapping);
      } else {
        console.error(error);

        handleOpenSnackbar({
          severity: "error",
          message: "خطا در ثبت اطلاعات کاربر",
        });
      }
    } finally {
      setIsUpdating(false);
    }
  }, [
    firstName,
    lastName,
    province,
    city,
    address,
    zipCode,
    postMethod,
    updateUser,
    handleOpenSnackbar,
  ]);

  // =========================================================
  // Return
  // =========================================================

  return {
    // User / Context
    user,
    currentRole,
    baseProfileUrl,
    allProvinces,

    // Form values
    firstName,
    lastName,
    province,
    cities,
    city,
    address,
    zipCode,

    // Errors
    firstNameError,
    lastNameError,
    provinceError,
    citiesLoading,
    cityError,
    addressError,
    zipCodeError,

    // Profile
    currentProfileImage,
    profileCompletion,

    // Loading
    isUpdating,
    isUploadingProfile,

    // Image / Crop
    preview,
    cropOpen,
    crop,
    zoom,
    croppedAreaPixels,

    // Form handlers
    handleFirstNameChange,
    handleLastNameChange,
    handleProvinceChange,
    handleCityChange,
    handleAddressChange,
    handleZipCodeChange,

    // File handlers
    handleOpenFilePicker,
    handleImageSelect,

    // Crop handlers
    handleCropChange,
    handleZoomChange,
    handleCropComplete,
    handleCloseCropper,
    handleProfileUpload,

    // Update
    handleUpdate,

    // Ref
    fileInputRef,
  };
};

export default useProfile;

import { useState } from "react";
import { persian2english } from "../components/ConvertDigits";

const useRecoveryPassword = () => {
  const [username, setUsername] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [isPhoneDisabled, setIsPhoneDisabled] = useState(false);

  const handleUsernameChange = (e) => {
    const currentValue = e.target.value;
    setUsername(persian2english(currentValue));
    if (currentValue?.length === 0) {
      setUsernameError("تکمیل گزینه موبایل الزامی است");
    } else {
      setUsernameError("");
    }
    const isValidPhone = validatePhoneNumber(currentValue, phoneFormat);
    if (!isValidPhone) {
      // setUsernameError("شماره موبایل نادرست است");
      setIsPhoneDisabled(true);
    } else {
      // setUsernameError("");
      setIsPhoneDisabled(false);
    }
  };

  return {
    // values
    username,
    isPhoneDisabled,

    // error messages
    usernameError,

    // setters if needed elsewhere
    setUsername,
    setIsPhoneDisabled,
    setUsernameError,

    // handlers
    handleUsernameChange,
  };
};

export default useRecoveryPassword;

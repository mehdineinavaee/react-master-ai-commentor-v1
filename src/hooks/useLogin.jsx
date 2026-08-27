import { useState } from "react";
import { persian2english } from "../components/ConvertDigits";

const useLogin = () => {
  const [username, setUsername] = useState("");
  const [usernameError, setUsernameError] = useState("");
  const [isPhoneDisabled, setIsPhoneDisabled] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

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

  const handlePasswordChange = (e) => {
    const currentValue = e.target.value;
    setPassword(persian2english(currentValue));
    if (currentValue?.length === 0) {
      setPasswordError("تکمیل گزینه رمز عبور الزامی است");
    } else {
      setPasswordError("");
    }
  };

  return {
    // values
    username,
    isPhoneDisabled,
    password,

    // error messages
    usernameError,
    passwordError,

    // setters if needed elsewhere
    setUsername,
    setIsPhoneDisabled,
    setPassword,
    setUsernameError,
    setPasswordError,

    // handlers
    handleUsernameChange,
    handlePasswordChange,
  };
};

export default useLogin;

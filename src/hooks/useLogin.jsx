import { useState } from "react";
import { persian2english } from "../components/ConvertDigits";

const useLogin = () => {
  const [username, setUsername] = useState("");
  const [usernameError, setUsernameError] = useState("");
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
    password,

    // error messages
    usernameError,
    passwordError,

    // setters if needed elsewhere
    setUsername,
    setPassword,
    setUsernameError,
    setPasswordError,

    // handlers
    handleUsernameChange,
    handlePasswordChange,
  };
};

export default useLogin;

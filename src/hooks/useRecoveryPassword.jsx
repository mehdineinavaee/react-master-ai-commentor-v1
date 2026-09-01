import { useState } from "react";
import { persian2english } from "../components/ConvertDigits";

const useRecoveryPassword = () => {
  const [username, setUsername] = useState("");
  const [usernameError, setUsernameError] = useState("");

  const handleUsernameChange = (e) => {
    const currentValue = e.target.value;
    setUsername(persian2english(currentValue));
    if (currentValue?.length === 0) {
      setUsernameError("تکمیل گزینه موبایل الزامی است");
    } else {
      setUsernameError("");
    }
  };

  return {
    // values
    username,

    // error messages
    usernameError,

    // setters if needed elsewhere
    setUsername,
    setUsernameError,

    // handlers
    handleUsernameChange,
  };
};

export default useRecoveryPassword;

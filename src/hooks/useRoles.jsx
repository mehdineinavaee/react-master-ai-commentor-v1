import { useState } from "react";
import regexPatterns from "../components/RegexPatterns";

const useRoles = () => {
  const [roleName, setRoleName] = useState("");
  const [roleNameError, setRoleNameError] = useState("");
  const [roleKey, setRoleKey] = useState("");
  const [roleKeyError, setRoleKeyError] = useState("");
  const [rolePriority, setRolePriority] = useState("");
  const [rolePriorityError, setRolePriorityError] = useState("");

  const handleRoleNameChange = (e) => {
    const currentValue = e.target.value;
    setRoleName(currentValue);
    if (currentValue?.length === 0) {
      setRoleNameError("تکمیل گزینه نام نقش الزامی است");
    } else {
      setRoleNameError("");
    }
  };

  const handleRoleKeyChange = (e) => {
    const currentValue = e.target.value;

    // جلوگیری از ورود حروف فارسی
    if (!regexPatterns.englishAndSymbolsOnly.test(currentValue)) {
      return;
    }

    setRoleKey(currentValue);
    if (currentValue?.length === 0) {
      setRoleKeyError("تکمیل گزینه شناسه نقش الزامی است");
    } else {
      setRoleKeyError("");
    }
  };

  const handleRolePriorityChange = (e) => {
    const currentValue = e.target.value;

    // فقط اعداد اجازه ورود دارند
    if (!regexPatterns.numbersOnly.test(currentValue)) {
      return;
    }

    setRolePriority(currentValue);
    if (currentValue?.length === 0) {
      setRolePriorityError("تکمیل گزینه اولویت نقش الزامی است");
    } else {
      setRolePriorityError("");
    }
  };

  return {
    // values
    roleName,
    roleKey,
    rolePriority,

    // error messages
    roleNameError,
    roleKeyError,
    rolePriorityError,

    // setters if needed elsewhere
    setRoleName,
    setRoleNameError,
    setRoleKey,
    setRoleKeyError,
    setRolePriority,
    setRolePriorityError,

    // handlers
    handleRoleNameChange,
    handleRoleKeyChange,
    handleRolePriorityChange
  };
};

export default useRoles;

import { useState } from "react";
import { persian2english } from "../components/ConvertDigits";

const useRegister = () => {
    const [username, setUsername] = useState("");
    const [usernameError, setUsernameError] = useState("");
    const [password, setPassword] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [confirmPasswordError, setConfirmPasswordError] = useState("");
    const [tooltipOpen, setTooltipOpen] = useState(false);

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

    const handleConfirmPasswordChange = (e) => {
        const currentValue = e.target.value;
        setConfirmPassword(persian2english(currentValue));
        if (currentValue?.length === 0) {
            setConfirmPasswordError("تکمیل گزینه تکرار رمز عبور الزامی است");
        } else {
            setConfirmPasswordError("");
        }
    };

    const handleFocus = () => {
        setTooltipOpen(true);
    };

    const handleBlur = () => {
        setTooltipOpen(false);
    };

    return {
        // values
        username,
        password,
        confirmPassword,
        tooltipOpen,

        // error messages
        usernameError,
        passwordError,
        confirmPasswordError,

        // setters if needed elsewhere
        setUsername,
        setPassword,
        setConfirmPassword,
        setTooltipOpen,
        setUsernameError,
        setPasswordError,
        setConfirmPasswordError,

        // handlers
        handleUsernameChange,
        handlePasswordChange,
        handleConfirmPasswordChange,
        handleFocus,
        handleBlur,
    };
};

export default useRegister;

import { useState } from "react";
import { persian2english } from "../components/ConvertDigits";

const useRegister = () => {
    const [username, setUsername] = useState("");
    const [usernameError, setUsernameError] = useState("");
    const [isPhoneDisabled, setIsPhoneDisabled] = useState(false);
    const [password, setPassword] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [passwordConfirm, setPasswordConfirm] = useState("");
    const [passwordConfirmError, setPasswordConfirmError] = useState("");
    const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
    const [tooltipOpen, setTooltipOpen] = useState(false);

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

    const handlePasswordConfirmChange = (e) => {
        const currentValue = e.target.value;
        setPasswordConfirm(persian2english(currentValue));
        if (currentValue?.length === 0) {
            setPasswordConfirmError("تکمیل گزینه تکرار رمز عبور الزامی است");
        } else {
            setPasswordConfirmError("");
        }
    };

    const handleFocus = () => {
        setTooltipOpen(true);
    };

    const handleBlur = () => {
        setTooltipOpen(false);
    };

    const handleShowPassword = () => setShowPassword((showPass) => !showPass);

    const handleShowPasswordConfirm = () =>
        setShowPasswordConfirm((showPassConfirm) => !showPassConfirm);

    return {
        // values
        username,
        isPhoneDisabled,
        password,
        showPassword,
        passwordConfirm,
        showPasswordConfirm,
        tooltipOpen,

        // error messages
        usernameError,
        passwordError,
        passwordConfirmError,

        // setters if needed elsewhere
        setUsername,
        setIsPhoneDisabled,
        setPassword,
        setShowPassword,
        setPasswordConfirm,
        setShowPasswordConfirm,
        setTooltipOpen,
        setUsernameError,
        setPasswordError,
        setPasswordConfirmError,

        // handlers
        handleUsernameChange,
        handlePasswordChange,
        handlePasswordConfirmChange,
        handleFocus,
        handleBlur,
        handleShowPassword,
        handleShowPasswordConfirm,
    };
};

export default useRegister;

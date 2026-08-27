import { useState } from "react";

const useSettings = () => {
  const [logo, setLogo] = useState([]);
  const [logoError, setLogoError] = useState("");
  const [favicon, setFavicon] = useState([]);
  const [faviconError, setFaviconError] = useState("");
  const [videoCover, setVideoCover] = useState([]);
  const [videoCoverError, setVideoCoverError] = useState("");
  const [videoUrl, setVideoUrl] = useState([]);
  const [videoUrlError, setVideoUrlError] = useState("");
  const [mainBackground, setMainBackground] = useState([]);
  const [mainBackgroundError, setMainBackgroundError] = useState("");
  const [slogan, setSlogan] = useState("");
  const [sloganError, setSloganError] = useState("");
  const [address, setAddress] = useState("");
  const [addressError, setAddressError] = useState("");
  const [instagram, setInstagram] = useState("");
  const [instagramError, setInstagramError] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [linkedinError, setLinkedinError] = useState("");
  const [phone1, setPhone1] = useState("");
  const [phone1Error, setPhone1Error] = useState("");
  const [phone2, setPhone2] = useState("");
  const [phone2Error, setPhone2Error] = useState("");
  const [tel, setTel] = useState("");
  const [telError, setTelError] = useState("");
  const [email1, setEmail1] = useState("");
  const [email1Error, setEmail1Error] = useState("");
  const [email2, setEmail2] = useState("");
  const [email2Error, setEmail2Error] = useState("");
  const [googleMapEmbedCode, setGoogleMapEmbedCode] = useState("");
  const [googleMapEmbedCodeError, setGoogleMapEmbedCodeError] = useState("");
  const [contactRows, setContactRows] = useState(10);
  const [contactRowsError, setContactRowsError] = useState("");
  const [userRows, setUserRows] = useState(12);
  const [userRowsError, setUserRowsError] = useState("");

  const handleLogoChange = (e) => {
    const currentValue = e.target.files[0];
    setLogo(currentValue);
    // console.log(logo);
  };

  const handleFaviconChange = (e) => {
    const currentValue = e.target.files[0];
    setFavicon(currentValue);
    // console.log(favicon);
  };

  const handleVideoCoverChange = (e) => {
    const currentValue = e.target.files[0];
    setVideoCover(currentValue);
    // console.log(videoCover);
  };

  const handleVideoUrlChange = (e) => {
    const currentValue = e.target.files[0];
    setVideoUrl(currentValue);
    // console.log(videoUrl);
  };

  const handleMainBackgroundChange = (e) => {
    const currentValue = e.target.files[0];
    setMainBackground(currentValue);
    // console.log(mainBackground);
  };

  const handleSloganChange = (e) => {
    const currentValue = e.target.value;
    setSlogan(currentValue);
  };

  const handleAddressChange = (e) => {
    const currentValue = e.target.value;
    setAddress(currentValue);
  };

  const handleInstagramChange = (e) => {
    const currentValue = e.target.value;
    setInstagram(currentValue);
  };

  const handleLinkedinChange = (e) => {
    const currentValue = e.target.value;
    setLinkedin(currentValue);
  };

  const handlePhone1Change = (e) => {
    const currentValue = e.target.value;
    const englishLettersOnly = /^[0-9+]*$/;
    if (!englishLettersOnly.test(currentValue)) {
      return;
    }
    setPhone1(currentValue);
  };

  const handlePhone2Change = (e) => {
    const currentValue = e.target.value;
    const englishLettersOnly = /^[0-9+]*$/;
    if (!englishLettersOnly.test(currentValue)) {
      return;
    }
    setPhone2(currentValue);
  };

  const handleTelChange = (e) => {
    const currentValue = e.target.value;
    const englishLettersOnly = /^[0-9+]*$/;
    if (!englishLettersOnly.test(currentValue)) {
      return;
    }
    setTel(currentValue);
  };

  const handleEmail1Change = (e) => {
    const currentValue = e.target.value;
    setEmail1(currentValue);
  };

  const handleEmail2Change = (e) => {
    const currentValue = e.target.value;
    setEmail2(currentValue);
  };

  const handleGoogleMapEmbedCodeChange = (e) => {
    const currentValue = e.target.value;
    setGoogleMapEmbedCode(currentValue);
  };

  const handleContactRowsChange = (e) => {
    const currentValue = e.target.value;
    setContactRows(currentValue);
    if (currentValue?.length === 0) {
      setContactRowsError("تکمیل گزینه تعداد سطرهای تماس با ما الزامی است");
    } else {
      setContactRowsError("");
    }
  };

  const handleUserRowsChange = (e) => {
    const currentValue = e.target.value;
    setUserRows(currentValue);
    if (currentValue?.length === 0) {
      setUserRowsError("تکمیل گزینه تعداد سطر کاربران الزامی است");
    } else {
      setUserRowsError("");
    }
  };

  return {
    // values
    logo,
    favicon,
    videoCover,
    videoUrl,
    mainBackground,
    slogan,
    address,
    instagram,
    linkedin,
    phone1,
    phone2,
    tel,
    email1,
    email2,
    googleMapEmbedCode,
    contactRows,
    userRows,

    // error messages
    logoError,
    faviconError,
    videoCoverError,
    videoUrlError,
    mainBackgroundError,
    sloganError,
    addressError,
    instagramError,
    linkedinError,
    phone1Error,
    phone2Error,
    telError,
    email1Error,
    email2Error,
    googleMapEmbedCodeError,
    contactRowsError,
    userRowsError,

    // setters if needed elsewhere
    setLogo,
    setLogoError,
    setFavicon,
    setFaviconError,
    setVideoCover,
    setVideoCoverError,
    setVideoUrl,
    setVideoUrlError,
    setMainBackground,
    setMainBackgroundError,
    setSlogan,
    setSloganError,
    setAddress,
    setAddressError,
    setInstagram,
    setInstagramError,
    setLinkedin,
    setLinkedinError,
    setPhone1,
    setPhone1Error,
    setPhone2,
    setPhone2Error,
    setTel,
    setTelError,
    setEmail1,
    setEmail1Error,
    setEmail2,
    setEmail2Error,
    setGoogleMapEmbedCode,
    setGoogleMapEmbedCodeError,
    setContactRows,
    setContactRowsError,
    setUserRows,
    setUserRowsError,

    // handlers
    handleLogoChange,
    handleFaviconChange,
    handleVideoCoverChange,
    handleVideoUrlChange,
    handleMainBackgroundChange,
    handleSloganChange,
    handleAddressChange,
    handleInstagramChange,
    handleLinkedinChange,
    handlePhone1Change,
    handlePhone2Change,
    handleTelChange,
    handleEmail1Change,
    handleEmail2Change,
    handleGoogleMapEmbedCodeChange,
    handleContactRowsChange,
    handleUserRowsChange,
  };
};

export default useSettings;

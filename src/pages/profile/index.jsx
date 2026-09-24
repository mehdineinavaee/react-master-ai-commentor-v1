import { Box, Grid } from "@mui/material";

import PageHeader from "../../components/PageHeader";

import ProfileSkeleton from "./ProfileSkeleton";
import ProfileSummary from "./components/ProfileSummary";
import ProfileForm from "./components/ProfileForm";
import ProfileImageCropper from "./components/ProfileImageCropper";

import useProfile from "../../hooks/useProfile";

const Profile = () => {
  const {
    // User / Context
    user,
    currentRole,
    baseProfileUrl,
    allProvinces,

    // Form
    firstName,
    firstNameError,
    lastName,
    lastNameError,
    province,
    provinceError,
    city,
    cityError,
    address,
    addressError,
    zipCode,
    zipCodeError,
    cities,
    citiesLoading,

    // Profile
    currentProfileImage,
    profileCompletion,

    // Loading
    isUpdating,
    isUploadingProfile,

    // Crop
    preview,
    cropOpen,
    crop,
    zoom,
    croppedAreaPixels,

    // Handlers
    handleFirstNameChange,
    handleLastNameChange,
    handleProvinceChange,
    handleCityChange,
    handleAddressChange,
    handleZipCodeChange,

    handleOpenFilePicker,
    handleImageSelect,

    handleCropChange,
    handleZoomChange,
    handleCropComplete,
    handleCloseCropper,
    handleProfileUpload,

    handleUpdate,

    // Ref
    fileInputRef,
  } = useProfile();

  if (!user) {
    return <ProfileSkeleton />;
  }

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 1600,
        mx: "auto",
        direction: "ltr",
        pb: 4,
      }}
    >
      {/* Header */}
      <PageHeader
        title="پروفایل کاربری"
        description="اطلاعات شخصی خود را تکمیل کنید"
      />
      <Grid
        container
        spacing={3}
        sx={{
          alignItems: "flex-start",
        }}
      >
        {/* Profile Summary */}

        <Grid
          size={{
            xs: 12,
            md: 4,
            lg: 3,
          }}
        >
          <ProfileSummary
            firstName={firstName}
            lastName={lastName}
            currentRole={currentRole}
            currentProfileImage={currentProfileImage}
            baseProfileUrl={baseProfileUrl}
            profileCompletion={profileCompletion}
            city={city}
            cities={cities}
            onOpenFilePicker={handleOpenFilePicker}
          />

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handleImageSelect}
          />
        </Grid>

        {/* Profile Form */}

        <Grid
          size={{
            xs: 12,
            md: 8,
            lg: 9,
          }}
        >
          <ProfileForm
            firstName={firstName}
            firstNameError={firstNameError}
            lastName={lastName}
            lastNameError={lastNameError}
            province={province}
            provinceError={provinceError}
            city={city}
            cityError={cityError}
            address={address}
            addressError={addressError}
            zipCode={zipCode}
            zipCodeError={zipCodeError}
            cities={cities}
            citiesLoading={citiesLoading}
            allProvinces={allProvinces}
            isUpdating={isUpdating}
            onFirstNameChange={handleFirstNameChange}
            onLastNameChange={handleLastNameChange}
            onProvinceChange={handleProvinceChange}
            onCityChange={handleCityChange}
            onAddressChange={handleAddressChange}
            onZipCodeChange={handleZipCodeChange}
            onUpdate={handleUpdate}
          />
        </Grid>
      </Grid>

      {/* Cropper */}

      <ProfileImageCropper
        open={cropOpen}
        preview={preview}
        crop={crop}
        zoom={zoom}
        isUploading={isUploadingProfile}
        croppedAreaPixels={croppedAreaPixels}
        onCropChange={handleCropChange}
        onZoomChange={handleZoomChange}
        onCropComplete={handleCropComplete}
        onClose={handleCloseCropper}
        onUpload={handleProfileUpload}
      />
    </Box>
  );
};

export default Profile;

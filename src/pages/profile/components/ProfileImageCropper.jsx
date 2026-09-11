import Cropper from "react-easy-crop";

import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
} from "@mui/material";

import {
  CheckCircleOutlined,
  Close,
  ZoomInOutlined,
  ZoomOutOutlined,
} from "@mui/icons-material";

import UploadProgressBar from "../../../components/UploadProgressBar";

import { getCroppedImg } from "../utils/cropImage";

const ProfileImageCropper = ({
  open,
  preview,
  crop,
  zoom,
  isUploading,
  croppedAreaPixels,
  onCropChange,
  onZoomChange,
  onCropComplete,
  onClose,
  onUpload,
}) => {
  const handleUpload = async () => {
    if (!preview || !croppedAreaPixels) return;

    try {
      const blob = await getCroppedImg(preview, croppedAreaPixels);

      await onUpload(blob);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontWeight: 800,
        }}
      >
        ویرایش تصویر پروفایل
        <IconButton onClick={onClose} disabled={isUploading}>
          <Close />
        </IconButton>
      </DialogTitle>

      <DialogContent
        sx={{
          p: 0,
          bgcolor: "background.default",
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: "100%",
            height: {
              xs: 340,
              sm: 450,
            },
            bgcolor: "common.black",
          }}
        >
          {preview && (
            <Cropper
              image={preview}
              crop={crop}
              zoom={zoom}
              aspect={1}
              cropShape="round"
              showGrid={false}
              onCropChange={onCropChange}
              onZoomChange={onZoomChange}
              onCropComplete={onCropComplete}
              objectFit="horizontal-cover"
            />
          )}
        </Box>
      </DialogContent>

      <DialogActions
        sx={{
          p: 2.5,
          flexDirection: "column",
          alignItems: "stretch",
          gap: 2,
        }}
      >
        {/* Zoom */}

        <Stack
          direction="row"
          spacing={1}
          sx={{
            px: 1,
            alignItems: "center",
          }}
        >
          <ZoomOutOutlined fontSize="small" />

          <Box sx={{ flex: 1 }}>
            <input
              type="range"
              min={1}
              max={3}
              step={0.1}
              value={zoom}
              disabled={isUploading}
              onChange={(event) => onZoomChange(Number(event.target.value))}
              style={{
                width: "100%",
                cursor: "pointer",
              }}
            />
          </Box>

          <ZoomInOutlined fontSize="small" />
        </Stack>

        {/* Buttons */}

        <Stack
          direction={{
            xs: "column",
            sm: "row",
          }}
          spacing={1.5}
        >
          <Button
            variant="contained"
            fullWidth
            loading={isUploading}
            loadingPosition="start"
            disabled={!preview || !croppedAreaPixels || isUploading}
            startIcon={<CheckCircleOutlined />}
            onClick={handleUpload}
            sx={{
              borderRadius: 2.5,
              py: 1.25,
              fontWeight: 800,
            }}
          >
            ذخیره تصویر
          </Button>

          <Button
            variant="outlined"
            fullWidth
            disabled={isUploading}
            startIcon={<Close />}
            onClick={onClose}
            sx={{
              borderRadius: 2.5,
              py: 1.25,
              fontWeight: 700,
            }}
          >
            انصراف
          </Button>
        </Stack>

        <Box sx={{ width: "100%" }}>
          <UploadProgressBar />
        </Box>
      </DialogActions>
    </Dialog>
  );
};

export default ProfileImageCropper;

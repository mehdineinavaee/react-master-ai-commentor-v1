import { forwardRef } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Slide,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import { useDialogContext } from "../context/DialogContext";

const Transition = forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const DialogComponent = () => {
  const {
    maxWidthDialog,
    dialogTitle,
    dialogContent,
    openDialog,
    handleCloseDialog,
  } = useDialogContext();

  return (
    <Dialog
      fullWidth
      maxWidth={maxWidthDialog}
      open={openDialog}
      onClose={handleCloseDialog}
      slots={{
        transition: Transition,
      }}
      aria-labelledby={dialogTitle ? "global-dialog-title" : undefined}
    >
      {dialogTitle && (
        <DialogTitle id="global-dialog-title">{dialogTitle}</DialogTitle>
      )}

      <IconButton
        aria-label="بستن"
        onClick={handleCloseDialog}
        sx={(theme) => ({
          position: "absolute",
          right: 8,
          top: 8,
          color: theme.palette.grey[500],
          zIndex: 1,
        })}
      >
        <CloseIcon />
      </IconButton>

      <DialogContent>{dialogContent}</DialogContent>
    </Dialog>
  );
};

export default DialogComponent;

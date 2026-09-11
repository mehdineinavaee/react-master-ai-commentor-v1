import { createContext, useContext, useState } from "react";

import AuthContext from "./AuthContext";
import ShowAvatar from "../components/ShowAvatar";

const DialogContext = createContext(null);

DialogContext.displayName = "DialogContext";

const DialogContextProvider = ({ children }) => {
  const { user } = useContext(AuthContext);

  const [openDialog, setOpenDialog] = useState(false);
  const [maxWidthDialog, setMaxWidthDialog] = useState("sm");
  const [dialogTitle, setDialogTitle] = useState("");
  const [dialogContent, setDialogContent] = useState(null);

  const handleOpenDialog = ({
    maxWidth = "sm",
    title = "",
    content = null,
  }) => {
    setMaxWidthDialog(maxWidth);
    setDialogTitle(title);
    setDialogContent(content);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  // Avatar Dialog
  const handleShowAvatar = () => {
    handleOpenDialog({
      maxWidth: "lg",
      title: "",
      content: <ShowAvatar user={user} />,
    });
  };

  const getAvatarDialog = () => ({
    maxWidth: "lg",
    title: "",
    content: <ShowAvatar user={user} />,
  });

  return (
    <DialogContext.Provider
      value={{
        maxWidthDialog,
        dialogTitle,
        dialogContent,
        openDialog,
        handleOpenDialog,
        handleCloseDialog,

        // Avatar
        handleShowAvatar,
        getAvatarDialog,
      }}
    >
      {children}
    </DialogContext.Provider>
  );
};

const useDialogContext = () => {
  const context = useContext(DialogContext);

  if (!context) {
    throw new Error(
      "useDialogContext must be used within a DialogContextProvider",
    );
  }

  return context;
};

export { useDialogContext, DialogContextProvider };

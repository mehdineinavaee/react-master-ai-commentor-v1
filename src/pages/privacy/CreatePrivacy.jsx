import { useState } from "react";
import useServices from "../../utils/useServices";
import { useSnackbarContext } from "../../context/SnackbarContext";
import { useDialogContext } from "../../context/DialogContext";
import usePrivacies from "../../hooks/usePrivacies";
import { handleValidationErrors } from "../../errors/HandleValidationErrors";
import {
  TextField,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  Stack,
} from "@mui/material";
import { CancelOutlined, SaveOutlined } from "@mui/icons-material";

const CreatePrivacy = (props) => {
  const { handleOpenSnackbar } = useSnackbarContext();
  const { handleCloseDialog } = useDialogContext();
  const { postMethod } = useServices();
  const [loadingStoreButton, setLoadingStoreButton] = useState(true);
  const {
    // values
    title,
    policyText,

    // error messages
    titleError,
    policyTextError,

    // setters if needed elsewhere
    setTitle,
    setPolicyText,
    setTitleError,
    setPolicyTextError,

    // handlers
    handleTitleChange,
    handlePolicyTextChange,
  } = usePrivacies();

  const handleStore = async () => {
    setLoadingStoreButton(false);

    try {
      const obj = {
        title: title,
        policy_text: policyText,
      };

      const response = await postMethod("/privacies", obj);

      props?.getPrivacy();

      if (response) {
        handleOpenSnackbar({
          message: "قانون با موفقیت ثبت شد",
        });
      }

      resetDialogItems();
    } catch (ex) {
      if (ex.response && ex.response?.status === 422) {
        const errors = ex.response.data.errors;
        const errorMapping = {
          title: setTitleError,
          policy_text: setPolicyTextError,
        };
        handleValidationErrors(errors, errorMapping);
      }
    } finally {
      setLoadingStoreButton(true);
    }
  };

  const resetDialogItems = () => {
    handleCloseDialog();
    setTitle("");
    setTitleError("");
    setPolicyText("");
    setPolicyTextError("");
  };

  return (
    <>
      <DialogContent>
        <Grid container rowSpacing={2} columnSpacing={2}>
          <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
            <Stack direction="column" gap={2}>
              <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                <TextField
                  fullWidth
                  variant="outlined"
                  type="text"
                  value={faTitle ?? ""}
                  onChange={handleTitleChange}
                  autoComplete="off"
                  label="عنوان"
                  multiline
                  rows={2}
                  required
                  slotProps={{
                    htmlInput: {
                      style: {
                        direction: "rtl",
                        textAlign: "justify",
                      },
                      maxLength: 200,
                    },
                  }}
                  error={Boolean(titleError)}
                  helperText={
                    titleError ? titleError : `${title?.length ?? 0}/200`
                  }
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                <TextField
                  fullWidth
                  variant="outlined"
                  type="text"
                  value={faPolicyText ?? ""}
                  onChange={handlePolicyTextChange}
                  autoComplete="off"
                  label="قانون"
                  multiline
                  rows={3}
                  required
                  slotProps={{
                    htmlInput: {
                      style: {
                        direction: "rtl",
                        textAlign: "justify",
                      },
                      maxLength: 500,
                    },
                  }}
                  error={Boolean(policyTextError)}
                  helperText={
                    policyTextError
                      ? policyTextError
                      : `${policyText?.length ?? 0}/500`
                  }
                />
              </Grid>
            </Stack>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button
          variant="outlined"
          startIcon={<CancelOutlined />}
          onClick={resetDialogItems}
        >
          انصراف
        </Button>
        <Button
          variant="outlined"
          loadingPosition="start"
          loading={!loadingStoreButton}
          disabled={!title || !policyText}
          startIcon={<SaveOutlined />}
          onClick={handleStore}
        >
          ذخیره
        </Button>
      </DialogActions>
    </>
  );
};

export default CreatePrivacy;

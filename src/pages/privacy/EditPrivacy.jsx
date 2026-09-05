import { useState, useEffect } from "react";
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

const EditPrivacy = (props) => {
  const { handleOpenSnackbar } = useSnackbarContext();
  const { handleCloseDialog } = useDialogContext();
  const { putMethod } = useServices();
  const [loadingUpdateButton, setLoadingUpdateButton] = useState(true);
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

  useEffect(() => {
    fillRow();
    // eslint-disable-next-line
  }, [props?.params]);

  function fillRow() {
    setTitle(props?.params.title);
    setTitleError("");
    setPolicyText(props?.params.policy_text);
    setPolicyTextError("");
  }

  const handleUpdate = async () => {
    setLoadingUpdateButton(false);

    try {
      if (!props?.params?.id) {
        handleOpenSnackbar({
          severity: "warning",
          message: "شناسه قانون یافت نشد",
        });
        return;
      }

      const obj = {
        title: title,
        policy_text: policyText,
      };

      const response = await putMethod(`/privacies/${props?.params?.id}`, obj);

      props?.getPrivacy();

      if (response) {
        handleOpenSnackbar({
          message: "قانون با موفقیت ویرایش شد",
        });
      }

      handleCloseDialog();
    } catch (ex) {
      if (ex.response && ex.response.status === 404) {
        handleOpenSnackbar({
          severity: "error",
          message: "رکورد مورد نظر قبلاً حذف شده است",
        });
      }
      if (ex.response && ex.response?.status === 422) {
        const errors = ex.response.data.errors;
        const errorMapping = {
          title: setTitleError,
          policy_text: setPolicyTextError,
        };
        handleValidationErrors(errors, errorMapping);
      }
    } finally {
      setLoadingUpdateButton(true);
    }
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
                  value={title ?? ""}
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
                  value={policyText ?? ""}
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
          onClick={handleCloseDialog}
        >
          انصراف
        </Button>
        <Button
          variant="outlined"
          loadingPosition="start"
          loading={!loadingUpdateButton}
          disabled={!title || policyText}
          startIcon={<SaveOutlined />}
          onClick={handleUpdate}
        >
          ذخیره
        </Button>
      </DialogActions>
    </>
  );
};

export default EditPrivacy;

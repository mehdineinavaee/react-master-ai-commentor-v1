import React, { useContext, useEffect, useState } from "react";
import useServices from "../../utils/useServices";
import useRoles from "../../hooks/useRoles";
import { useDialogContext } from "../../context/DialogContext";
import { useSnackbarContext } from "../../context/SnackbarContext";
import RolesContext from "../../context/RolesContext";
import { handleValidationErrors } from "../../errors/HandleValidationErrors";
import {
  TextField,
  DialogContent,
  DialogActions,
  Grid,
  Button,
  Stack,
} from "@mui/material";
import { CancelOutlined, SaveOutlined } from "@mui/icons-material";

const EditRoles = (props) => {
  const { putMethod } = useServices();
  const { handleCloseDialog } = useDialogContext();
  const { handleOpenSnackbar } = useSnackbarContext();
  const { getRoles } = useContext(RolesContext);
  const [loadingUpdateButton, setLoadingUpdateButton] = useState(true);
  const {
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
    handleRolePriorityChange,
  } = useRoles();

  useEffect(() => {
    fillItems();
    // eslint-disable-next-line
  }, [props?.params]);

  function fillItems() {
    setRoleName(props?.params?.role_name);
    setRoleNameError("");
    setRoleKey(props?.params?.role_key);
    setRoleKeyError("");
    setRolePriority(props?.params?.priority);
    setRolePriorityError("");
  }

  const handleUpdate = async () => {
    setLoadingUpdateButton(false);

    try {
      if (!props?.params.id) {
        handleOpenSnackbar({
          severity: "warning",
          // message: "شناسه نقش یافت نشد"
          message: role_id_not_found,
        });
        return;
      }

      const obj = {
        role_name: roleName,
        role_key: roleKey,
        priority: rolePriority,
      };

      const response = await putMethod(`/roles/${props?.params.id}`, obj);

      if (response?.status >= 200 && response?.status <= 206) {
        getRoles();
        handleOpenSnackbar({
          message: "نقش با موفقیت ویرایش شد",
        });
        handleCloseDialog();
      }
    } catch (ex) {
      if (ex.response && ex.response?.status === 422) {
        const errors = ex.response.data.errors;
        const errorMapping = {
          role_name: setRoleNameError,
          role_key: setRoleKeyError,
          priority: setRolePriorityError,
        };
        handleValidationErrors(errors, errorMapping);
      }
    } finally {
      setLoadingUpdateButton(true);
    }
  };

  return (
    <React.Fragment>
      <DialogContent>
        <Grid container rowSpacing={2} columnSpacing={2}>
          <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
            <Stack direction="column" gap={2}>
              <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                <TextField
                  fullWidth
                  variant="outlined"
                  type="text"
                  value={roleName ?? ""}
                  onChange={handleRoleNameChange}
                  autoComplete="off"
                  label="نام نقش"
                  required
                  slotProps={{
                    htmlInput: {
                      style: { direction: "rtl", textAlign: "center" },
                      maxLength: 100,
                    },
                  }}
                  error={Boolean(roleNameError)}
                  helperText={roleNameError}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                <TextField
                  fullWidth
                  variant="outlined"
                  type="text"
                  value={roleKey ?? ""}
                  onChange={handleRoleKeyChange}
                  autoComplete="off"
                  label="شناسه نقش"
                  required
                  slotProps={{
                    htmlInput: {
                      style: { direction: "ltr", textAlign: "center" },
                      maxLength: 100,
                    },
                  }}
                  error={Boolean(roleKeyError)}
                  helperText={roleKeyError}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
                <TextField
                  fullWidth
                  variant="outlined"
                  type="text"
                  value={rolePriority ?? ""}
                  onChange={handleRolePriorityChange}
                  autoComplete="off"
                  label="اولویت نقش"
                  required
                  slotProps={{
                    htmlInput: {
                      style: { direction: "ltr", textAlign: "center" },
                      maxLength: 2,
                    },
                  }}
                  error={Boolean(rolePriorityError)}
                  helperText={rolePriorityError}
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
          disabled={!roleName || !roleKey || !rolePriority}
          startIcon={<SaveOutlined />}
          onClick={handleUpdate}
        >
          ذخیره
        </Button>
      </DialogActions>
    </React.Fragment>
  );
};

export default EditRoles;

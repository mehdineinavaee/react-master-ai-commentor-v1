import { useContext, useEffect, useState } from "react";
import useServices from "../../utils/useServices";
import { useSnackbarContext } from "../../context/SnackbarContext";
import { useDialogContext } from "../../context/DialogContext";
import RolesContext from "./../../context/RolesContext";
import UsersContext from "../../context/UsersContext";
import {
  TextField,
  DialogContent,
  DialogActions,
  Grid,
  FormControlLabel,
  Switch,
  FormControl,
  InputLabel,
  Select,
  FormHelperText,
  MenuItem,
  Checkbox,
  ListItemText,
  OutlinedInput,
  Button,
  Alert,
} from "@mui/material";
import { CancelOutlined, SaveOutlined } from "@mui/icons-material";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

const UserSettings = (props) => {
  const { handleOpenSnackbar } = useSnackbarContext();
  const { handleCloseDialog } = useDialogContext();
  const { getAllRoles, allRoles } = useContext(RolesContext);
  const { getUsers } = useContext(UsersContext);
  const { putMethod, patchMethod } = useServices();
  const [loadingUpdateButton, setLoadingUpdateButton] = useState(true);
  const [roles, setRoles] = useState([]);
  const [rolesError, setRolesError] = useState("");
  const [loadingSuspend, setLoadingSuspend] = useState(false);
  const [suspend, setSuspend] = useState(false);
  const [loadingBlock, setLoadingBlock] = useState(false);
  const [block, setBlock] = useState(false);
  const [loadingActiveAccount, setLoadingActiveAccount] = useState(false);
  const [activeAccount, setActiveAccount] = useState(false);

  useEffect(() => {
    getAllRoles();
    fillRoles();
    // eslint-disable-next-line
  }, [props?.user?.id]);

  useEffect(() => {
    fillItems();
    // eslint-disable-next-line
  }, [
    props?.user?.is_suspended,
    props?.user?.is_blocked,
    props?.user?.active_account,
  ]);

  function fillRoles() {
    const list = props?.user?.roles.map((item) => item.role_name);
    setRoles(list);
    setRolesError("");
  }

  function fillItems() {
    setSuspend(props?.user?.is_suspended ?? false);
    setBlock(props?.user?.is_blocked ?? false);
    setActiveAccount(props?.user?.active_account ?? false);
  }

  const handleUpdate = async () => {
    setLoadingUpdateButton(false);

    try {
      if (!props?.user?.id) {
        handleOpenSnackbar({
          severity: "warning",
          message: "شناسه کاربر یافت نشد"
        });
        return;
      }

      const obj = {
        dir: "rtl",
        roles: roles,
      };

      const response = await putMethod(`/users/${props?.user?.id}/roles`, obj);

      if (response) {
        handleOpenSnackbar({
          message: "تنظیمات با موفقیت انجام شد"
        });
      }

      handleCloseDialog();
      getUsers();
    } catch (ex) {
      if (ex.response && ex.response.status === 404) {
        handleOpenSnackbar({
          severity: "error",
          message: "رکورد مورد نظر قبلاً حذف شده است"
        });
      }
    } finally {
      setLoadingUpdateButton(true);
    }
  };

  const handleRolesChange = (event) => {
    const {
      target: { value },
    } = event;
    setRoles(typeof value === "string" ? value.split(",") : value);
    if (value.length === 0) {
      setRolesError("تکمیل گزینه نقش الزامی است");
    } else {
      setRolesError("");
    }
  };

  const handleSuspend = async (e) => {
    setLoadingSuspend(true);

    try {
      if (!props?.user?.id) {
        handleOpenSnackbar({
          severity: "warning",
          message: "شناسه کاربر یافت نشد"
        });
        return;
      }

      const isChecked = e.target.checked;
      setSuspend(Boolean(isChecked));

      const obj = {
        is_suspended: isChecked ? 1 : 0,
      };

      const response = await patchMethod(
        `/users/${props?.user?.id}/suspend`,
        obj,
      );
      getUsers();

      if (response) {
        handleOpenSnackbar({
          message: isChecked ? "کاربر تعلیق شد": "تعلیق حساب کاربری پایان یافت"
        });
      }
    } catch (ex) {
      handleOpenSnackbar({
        severity: "error",
        message: "An error occurred while updating suspension status",
      });
    } finally {
      setLoadingSuspend(false);
    }
  };

  const handleBlock = async (e) => {
    setLoadingBlock(true);

    try {
      if (!props?.user?.id) {
        handleOpenSnackbar({
          severity: "warning",
          message: "شناسه کاربر یافت نشد"
        });
        return;
      }

      const isChecked = e.target.checked;
      setBlock(Boolean(isChecked));

      const obj = {
        is_blocked: isChecked ? 1 : 0,
      };

      const response = await patchMethod(
        `/users/${props?.user?.id}/block`,
        obj,
      );
      getUsers();

      if (response) {
        handleOpenSnackbar({
          message: isChecked ? "کاربر بلاک شد" : "وضعیت حساب کاربری از «مسدود شده» به «فعال» تغییر یافت"
        });
      }
    } catch (ex) {
      handleOpenSnackbar({
        severity: "error",
        message: "An error occurred while updating block status",
      });
    } finally {
      setLoadingBlock(false);
    }
  };

  const handleActiveAccount = async (e) => {
    setLoadingActiveAccount(true);

    try {
      if (!props?.user?.id) {
        handleOpenSnackbar({
          severity: "warning",
          message: "شناسه کاربر یافت نشد"
        });
        return;
      }

      const isChecked = e.target.checked;
      setActiveAccount(Boolean(isChecked));

      const obj = {
        active_account: isChecked ? 1 : 0,
      };

      const response = await patchMethod(
        `/users/${props?.user?.id}/activate`,
        obj,
      );
      getUsers();

      if (response) {
        handleOpenSnackbar({
          message: isChecked ? "حساب کاربری فعال شد" : "حساب کاربری غیرفعال شد"
        });
      }
    } catch (ex) {
      handleOpenSnackbar({
        severity: "error",
        message: "An error occurred while updating active account status",
      });
    } finally {
      setLoadingActiveAccount(false);
    }
  };

  return (
    <>
      <DialogContent>
        <Grid container rowSpacing={2} columnSpacing={2}>
          <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12, xl: 12 }}>
            <Alert severity="warning" sx={{ textAlign: "justify" }}>
              در صورتی که کاربر فرم پروفایل خود را تکمیل نکرده باشد امکان تغییر وضعیت نقش وجود ندارد.
            </Alert>
          </Grid>

          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6, xl: 6 }}>
            <TextField
              fullWidth
              variant="outlined"
              type="text"
              value={props?.user?.full_name}
              autoComplete="off"
              disabled
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6, xl: 6 }}>
            <FormControl required fullWidth error={Boolean(rolesError)}>
              <InputLabel id="roles-label">{role_input}</InputLabel>
              <Select
                disabled={
                  roles.length === 0 ||
                  !props?.user?.first_name ||
                  !props?.user?.last_name
                }
                labelId="roles-label"
                id="roles-multiple-checkbox"
                multiple
                value={roles ?? []}
                onChange={handleRolesChange}
                input={
                  <OutlinedInput
                    label="نقش"
                  />
                }
                renderValue={(selected) => selected.join("، ")}
                MenuProps={MenuProps}
              >
                {allRoles?.allRoles?.map((item) => (
                  <MenuItem key={item?.id} value={item?.role_name}>
                    <Checkbox checked={roles.indexOf(item?.role_name) > -1} />
                    <ListItemText primary={item?.role_name} />
                  </MenuItem>
                ))}
              </Select>
              <FormHelperText>{rolesError}</FormHelperText>
            </FormControl>
          </Grid>

          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4, xl: 4 }}>
            <FormControlLabel
              control={
                <Switch
                  onChange={handleSuspend}
                  checked={suspend}
                  disabled={loadingSuspend}
                />
              }
              label="تعلیق حساب کاربری"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4, xl: 4 }}>
            <FormControlLabel
              control={
                <Switch
                  onChange={handleBlock}
                  checked={block}
                  disabled={loadingBlock}
                />
              }
              label="مسدودسازی حساب کاربری"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 12, md: 4, lg: 4, xl: 4 }}>
            <FormControlLabel
              control={
                <Switch
                  onChange={handleActiveAccount}
                  checked={activeAccount}
                  disabled={loadingActiveAccount}
                />
              }
              label="فعال‌سازی حساب کاربری"
            />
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
          disabled={
            roles.length === 0 ||
            !props?.user?.first_name ||
            !props?.user?.last_name
          }
          startIcon={<SaveOutlined />}
          onClick={handleUpdate}
        >
          ذخیره
        </Button>
      </DialogActions>
    </>
  );
};

export default UserSettings;

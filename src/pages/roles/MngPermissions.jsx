import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useServices from "../../utils/useServices";
import AuthContext from "../../context/AuthContext";
import { useSnackbarContext } from "../../context/SnackbarContext";
import PermissionsContext from "../../context/PermissionsContext";
import CustomDataGrid from "../../components/CustomDataGrid";
import { Box, Button, Stack } from "@mui/material";
import { SaveOutlined } from "@mui/icons-material";

const MngPermissions = () => {
  const { roleId } = useParams();
  const { postMethod } = useServices();
  const { me } = useContext(AuthContext);
  const { handleOpenSnackbar } = useSnackbarContext();
  const {
    permissions,
    setPermissions,
    selectedPermissions,
    setSelectedPermissions,
    setSelectedRow,
    getPermissionsByRoleId
  } = useContext(PermissionsContext);
  const [loadingModifyPermissions, setLoadingModifyPermissions] = useState(true);

  useEffect(() => {
    setSelectedPermissions([]);
    // eslint-disable-next-line
  }, [roleId]);

  useEffect(() => {
    if (roleId) {
      getPermissionsByRoleId(roleId);
    }
    // eslint-disable-next-line
  }, [permissions?.pagination?.rows, permissions?.pagination?.total, permissions?.pagination?.page]);

  useEffect(() => {
    if (permissions.selected?.length > 0 && selectedPermissions.length === 0) {
      setSelectedPermissions(permissions.selected);
    }
  }, [permissions.selected]);

  const columns = [
    {
      field: "key",
      headerName: "شناسه مجوز",
      flex: 1,
    },
    {
      field: "name",
      headerName: "نام مجوز",
      flex: 1,
    },
  ];

  const handleModifyPermissions = async () => {
    setLoadingModifyPermissions(false);

    try {
      if (!roleId) {
        handleOpenSnackbar({
          severity: "warning",
          message: "شناسه نقش یافت نشد"
        });
        return;
      }

      const obj = {
        permission_ids: selectedPermissions || []
      };

      const response = await postMethod(`/roles/${roleId}/permissions/query`, obj);

      if (response) {
        await getPermissionsByRoleId(roleId);
        await me();
        handleOpenSnackbar({
          message: "حذف یا اضافه مجوزها به نقش انجام شد"
        });
      }
    } catch (ex) {
      if (ex.response?.data?.errors?.popup) {
        handleOpenSnackbar({
          severity: "error",
          message: ex.response.data.errors.popup[0]
        });
      }
    } finally {
      setLoadingModifyPermissions(true);
    }
  };

  return (
      <Box mt="50px" mb="50px" className="container">
        <Stack direction="row" spacing={1}>
          <Button
            variant="outlined"
            loadingPosition="start"
            loading={!loadingModifyPermissions}
            startIcon={<SaveOutlined />}
            onClick={handleModifyPermissions}
            disabled={selectedPermissions.length === 0}
          >
            ذخیره
          </Button>
        </Stack>

        <CustomDataGrid
          loading={permissions.loading}
          myData={permissions.permissions}
          myColumns={columns}
          setSelectedRow={setSelectedRow}
          setFunc={setPermissions}
          from={permissions.pagination.from}
          to={permissions.pagination.to}
          total={permissions.pagination.total}
          selectedItems={selectedPermissions}
          setSelectedItems={setSelectedPermissions}
          checkboxSelection
          toolbarFilter={false}
          toolbarExport={false}
        />
      </Box>
  );
};

export default MngPermissions;

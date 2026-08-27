import { useContext } from "react";
import PermissionsContext from "../context/PermissionsContext";

const usePermissions = () => {
  const { userPermissions = [] } = useContext(PermissionsContext);

  const hasPermission = (perm) => userPermissions.some((p) => p.key === perm);

  return { userPermissions, hasPermission };
};

export default usePermissions;

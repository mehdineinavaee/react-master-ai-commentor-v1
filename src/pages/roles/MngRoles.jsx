import { useContext, useEffect, useRef } from "react";
import { useDialogContext } from "../../context/DialogContext";
import RolesContext from "../../context/RolesContext";
import CreateRoles from "./CreateRoles";
import RolesPost from "./RolesPost";
import { Box, Button, Grid } from "@mui/material";
import { Add } from "@mui/icons-material";

const MngRoles = () => {
  const { handleOpenDialog } = useDialogContext();
  const { getRoles, roles } = useContext(RolesContext);
  const isMounted = useRef(false);

  useEffect(() => {
    if (!isMounted.current) {
      getRoles();
      isMounted.current = true;
    }
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    getRoles();
    // eslint-disable-next-line
  }, [roles?.pagination?.page]);

  return (
    <Box>
      <Grid mb={2}>
        <Button
          onClick={() =>
            handleOpenDialog(
              "sm", // xs sm md lg xl
              "افزودن نقش",
              <CreateRoles />,
            )
          }
          variant="outlined"
          startIcon={<Add />}
        >
          افزودن
        </Button>
      </Grid>
      <Box className="row">
        {roles?.roles?.map((role, index) => (
          <RolesPost key={index} role={role} />
        ))}
      </Box>
      <Box sx={{ justifyContent: "center", display: "flex" }}>
        {roles?.pagination?.lastPage !== 1 && (
          <Pagination
            count={roles?.pagination?.lastPage}
            onChange={(e, value) =>
              setUsers((prev) => ({
                ...prev,
                pagination: {
                  ...prev.pagination,
                  page: value,
                },
              }))
            }
          />
        )}
      </Box>
    </Box>
  );
};

export default MngRoles;

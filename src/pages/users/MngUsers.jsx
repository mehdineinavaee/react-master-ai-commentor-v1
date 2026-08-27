import { useContext, useEffect, useRef } from "react";
import UsersContext from "../../context/UsersContext";
import UsersPost from "./UsersPost";
import { Box, Pagination } from "@mui/material";

const MngUsers = () => {
  const { getUsers, users, setUsers } = useContext(UsersContext);
  const isMounted = useRef(false);

  useEffect(() => {
    if (!isMounted.current) {
      getUsers();
      isMounted.current = true;
    }
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    getUsers();
    // eslint-disable-next-line
  }, [users?.pagination?.page]);

  return (
    <Box>
      <Box className="row">
        {users?.users?.map((user, index) => (
          <UsersPost key={index} user={user} />
        ))}
      </Box>
      <Box sx={{ justifyContent: "center", display: "flex" }}>
        {users?.pagination?.lastPage !== 1 && (
          <Pagination
            count={users?.pagination?.lastPage}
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

export default MngUsers;

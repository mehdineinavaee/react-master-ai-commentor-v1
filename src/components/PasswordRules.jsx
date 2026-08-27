import { Box } from "@mui/material";

const PasswordRules = () => {
  return (
    <Box>
      <Box>
        رمز عبور باید حداقل هشت کاراکتر باشد.
      </Box>
      <Box>
        رمز عبور باید حداقل شامل یک حرف بزرگ باشد.
      </Box>
      <Box>
        رمز عبور باید حداقل شامل یک حرف کوچک باشد.
      </Box>
      <Box>
        رمز عبور باید حداقل شامل یک عدد باشد.
      </Box>
      <Box>
        رمز عبور نباید شامل فاصله باشد.
      </Box>
    </Box>
  );
};

export default PasswordRules;

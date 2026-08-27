export function handleValidationErrors(errors, errorMapping) {
  Object.entries(errorMapping).forEach(([key, setter]) => {
    if (errors[key]) {
      const message = Array.isArray(errors[key]) ? errors[key][0] : errors[key];
      setter(message);
    }
  });
}

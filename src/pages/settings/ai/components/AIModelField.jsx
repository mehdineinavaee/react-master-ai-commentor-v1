import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";

import { modelOptions } from "../data/aiData";

export default function AIModelField({ value, onChange }) {
  return (
    <FormControl fullWidth>
      <InputLabel id="ai-model-label">مدل هوش مصنوعی</InputLabel>

      <Select
        labelId="ai-model-label"
        name="model"
        value={value}
        label="مدل هوش مصنوعی"
        onChange={onChange}
      >
        {modelOptions.map((model) => (
          <MenuItem key={model.value} value={model.value}>
            {model.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}

import TextField from "@mui/material/TextField";

export default function Input({
  label,
  value,
  onChange,
  error,
  type = "text",
}) {
  return (
    <TextField
      fullWidth
      margin="normal"
      label={label}
      type={type}
      value={value}
      onChange={onChange}
      error={Boolean(error)}
      helperText={error || ""}
      variant="outlined"
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "6px",
        },
      }}
    />
  );
}

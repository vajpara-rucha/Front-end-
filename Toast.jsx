import { Snackbar, Alert } from "@mui/material";

export default function Toast({ open, handleClose, message }) {
  return (
    <Snackbar open={open} autoHideDuration={2000} onClose={handleClose}>
      <Alert severity="success" onClose={handleClose}>
        {message}
      </Alert>
    </Snackbar>
  );
}

import { Button } from "@mui/material";

export default function Button1({ text, onClick }) {
  return (
    <Button variant="contained" onClick={onClick} sx={{ mt: 2 }}>
      {text}
    </Button>
  );
}

import { useState } from "react";
import { Button, Typography, Stack } from "@mui/material";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <Stack spacing={2} alignItems="center">
      <Typography variant="h6">Count: {count}</Typography>
      <Stack direction="row" spacing={2}>
        <Button variant="contained" onClick={() => setCount(count + 1)}>+</Button>
        <Button variant="outlined" onClick={() => setCount(count - 1)}>-</Button>
      </Stack>
    </Stack>
  );
}

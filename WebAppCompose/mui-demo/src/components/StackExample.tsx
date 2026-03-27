// src/components/StackExample.tsx
import { Stack, Button } from "@mui/material";


export default function StackExample() {
  return (
    <Stack direction="row" spacing={2}>
      <Button variant="contained">按鈕 1</Button>
      <Button variant="contained">按鈕 2</Button>
      <Button variant="contained">按鈕 3</Button>
    </Stack>
  );
}

// src/components/GridExample.tsx
import { Grid, Box } from "@mui/material";

export default function GridExample() {
  return (
    <Grid container spacing={2}>
      <Grid size={6}>
        <Box sx={{ background: "#eee", padding: 2 }}>左側</Box>
      </Grid>
      <Grid size={6}>
        <Box sx={{ background: "#ddd", padding: 2 }}>右側</Box>
      </Grid>
    </Grid>
  );
}

// src/components/GridSpacingExample.tsx
import { Grid, Box } from "@mui/material";


export default function GridSpacingExample() {
  return (
    <Grid container spacing={2}>
      <Grid size={4}>
        <Box sx={{ background: "#eee", padding: 2 }}>A</Box>
      </Grid>
      <Grid size={4}>
        <Box sx={{ background: "#eee", padding: 2 }}>B</Box>
      </Grid>
      <Grid size={4}>
        <Box sx={{ background: "#eee", padding: 2 }}>C</Box>
      </Grid>
    </Grid>
  );
}

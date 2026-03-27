// src/components/AutoLayoutGrid.tsx
import { Grid, Box } from "@mui/material";


export default function AutoLayoutGrid() {
  return (
    <Grid container spacing={2}>
      <Grid>
        <Box sx={{ background: "#eee", padding: 2 }}>項目 1</Box>
      </Grid>
      <Grid>
        <Box sx={{ background: "#eee", padding: 2 }}>項目 2</Box>
      </Grid>
      <Grid>
        <Box sx={{ background: "#eee", padding: 2 }}>項目 3</Box>
      </Grid>
    </Grid>
  );
}

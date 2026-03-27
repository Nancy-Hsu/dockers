// src/components/ResponsiveGrid.tsx
import { Grid, Box } from "@mui/material";


export default function ResponsiveGrid() {
  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <Box sx={{ background: "#eee", padding: 2 }}>響應式項目</Box>
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <Box sx={{ background: "#ccc", padding: 2 }}>響應式項目</Box>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <Box sx={{ background: "#aaa", padding: 2 }}>響應式項目</Box>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <Box sx={{ background: "#888", padding: 2 }}>響應式項目</Box>
      </Grid>


    </Grid>
  );
}

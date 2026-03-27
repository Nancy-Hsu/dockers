// src/components/BasicGridLayout.tsx
import { Grid, Box } from "@mui/material";

export default function BasicGridLayout() {
  return (
    <Grid container spacing={2}>
      <Grid size={{ md: 6, lg: 4 }}> 
        <Box sx={{ background: "#eee", padding: 2 }}>項目 1</Box>
      </Grid>
      <Grid size={{ md: 6, lg: 4 }}>
        <Box sx={{ background: "#ddd", padding: 2 }}>項目 2</Box>
      </Grid>
      <Grid size={{ md: 12, lg: 6 }}>
        <Box sx={{ background: "#ccc", padding: 2 }}>項目 3</Box>
      </Grid>
    </Grid>
  );
}

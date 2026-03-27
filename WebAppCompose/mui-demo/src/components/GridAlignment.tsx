// src/components/GridAlignment.tsx
import { Grid, Box } from "@mui/material";


export default function GridAlignment() {
  return (
    <Grid
      container
      spacing={2}
      justifyContent="center"
      alignItems="center"
      sx={{ height: 200, background: "#fafafa" }}
    >
      <Grid>
        <Box sx={{ background: "#ddd", padding: 2 }}>置中內容</Box>
      </Grid>
    <Grid>
        <Box sx={{ background: "#ddd", padding: 2 }}>其他內容</Box>
      </Grid>
    </Grid>
   
  );
}

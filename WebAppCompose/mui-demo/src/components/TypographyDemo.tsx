// src/components/TypographyDemo.tsx
import { Typography, Box } from "@mui/material";


export default function TypographyDemo() {
  return (
    <Box sx={{ padding: 2 }}>
      <Typography variant="h1">標題 H1</Typography>


      <Typography variant="h2" gutterBottom>
        標題 H2
      </Typography>


      <Typography variant="body1">
        這是一般段落文字，使用 body1 樣式。
      </Typography>


      <Typography variant="body2" color="text.secondary">
        這是較小的文字，使用 body2 樣式。
      </Typography>
    </Box>
  );
}

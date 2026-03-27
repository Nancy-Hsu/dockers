// src/components/StickyHeaderTable.tsx


import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper
} from "@mui/material";


export default function StickyHeaderTable() {
  return (
    <TableContainer component={Paper} sx={{ maxHeight: 300 }}>
      <Table stickyHeader>
        <TableHead>
          <TableRow>
            <TableCell>標題 1</TableCell>
            <TableCell>標題 2</TableCell>
          </TableRow>
        </TableHead>


        <TableBody>
          {Array.from({ length: 30 }).map((_, i) => (
            <TableRow key={i}>
              <TableCell>資料 {i + 1}</TableCell>
              <TableCell>內容 {i + 1}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

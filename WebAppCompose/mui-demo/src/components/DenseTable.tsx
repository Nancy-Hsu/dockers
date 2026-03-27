// src/components/DenseTable.tsx


import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper
} from "@mui/material";


export default function DenseTable() {
  return (
    <TableContainer component={Paper}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>姓名</TableCell>
            <TableCell>年齡</TableCell>
          </TableRow>
        </TableHead>


        <TableBody>
          <TableRow>
            <TableCell>小明</TableCell>
            <TableCell>20</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
}

// src/components/PaginatedTable.tsx
import { useState } from "react";
import {
  Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, Paper, TablePagination
} from "@mui/material";


const rows = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: `使用者 ${i + 1}`,
}));


export default function PaginatedTable() {
  const [page, setPage] = useState(0);
  const rowsPerPage = 10;


  return (
    <Paper>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>姓名</TableCell>
            </TableRow>
          </TableHead>


          <TableBody>
            {rows
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.id}</TableCell>
                  <TableCell>{row.name}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>


      <TablePagination
        component="div"
        count={rows.length}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={(_, newPage) => setPage(newPage)}
        rowsPerPageOptions={[10]}
      />
    </Paper>
  );
}

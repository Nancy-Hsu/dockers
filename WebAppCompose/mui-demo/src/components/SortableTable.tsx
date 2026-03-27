// src/components/SortableTable.tsx
import { useState } from "react";
import {
  Table, TableHead, TableRow, TableCell, TableBody,
  TableSortLabel, TableContainer, Paper
} from "@mui/material";


type User = { name: string; age: number };


const rows: User[] = [
  { name: "小明", age: 20 },
  { name: "小美", age: 25 },
  { name: "阿華", age: 22 },
];


export default function SortableTable() {
  const [order, setOrder] = useState<"asc" | "desc">("asc");


  const sortedRows = [...rows].sort((a, b) =>
    order === "asc" ? a.age - b.age : b.age - a.age
  );


  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>姓名</TableCell>
            <TableCell sortDirection={order}>
              <TableSortLabel
                active
                direction={order}
                onClick={() => setOrder(order === "asc" ? "desc" : "asc")}
              >
                年齡
              </TableSortLabel>
            </TableCell>
          </TableRow>
        </TableHead>


        <TableBody>
          {sortedRows.map((row) => (
            <TableRow key={row.name}>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.age}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

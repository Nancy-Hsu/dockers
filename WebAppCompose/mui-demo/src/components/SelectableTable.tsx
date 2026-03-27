// src/components/SelectableTable.tsx
import { useState } from "react";
import {
  Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, Checkbox, Paper
} from "@mui/material";


const rows = [
  { id: 1, name: "小明" },
  { id: 2, name: "小美" },
  { id: 3, name: "阿華" },
];


export default function SelectableTable() {
  const [selected, setSelected] = useState<number[]>([]);


  const toggle = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );


  };


  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>目前選取的項目：{selected.join(", ")}</TableCell>
            <TableCell>姓名</TableCell>
          </TableRow>
        </TableHead>


        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id}>
              <TableCell>
                <Checkbox
                  checked={selected.includes(row.id)}
                  onChange={() => toggle(row.id)}
                />
              </TableCell>
              <TableCell>{row.name}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
         
  );
}

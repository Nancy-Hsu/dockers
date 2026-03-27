// src/components/CrudTable.tsx

import  { useState } from "react";
import {
  Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, Paper, TextField, Button
} from "@mui/material";

export default function CrudTable() {
  const [rows, setRows] = useState<{ name: string; age: number }[]>([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState<number | "">("");

  const addRow = () => {
    if (!name || !age) return;
    setRows([...rows, { name, age: Number(age) }]);
    setName("");
    setAge("");
  };

  return (
    <>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <TextField label="姓名" value={name} onChange={(e) => setName(e.target.value)} />
        <TextField label="年齡" type="number" value={age} onChange={(e) => setAge(e.target.value === "" ? "" : Number(e.target.value))} />
        <Button variant="contained" onClick={addRow}>新增</Button>
      </div>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>姓名</TableCell>
              <TableCell>年齡</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.map((row, i) => (
              <TableRow key={i}>
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.age}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}

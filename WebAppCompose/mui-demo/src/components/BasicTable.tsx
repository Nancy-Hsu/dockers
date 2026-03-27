// src/components/BasicTable.tsx
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";


type User = {
  id: number;
  name: string;
  age: number;
};


const rows: User[] = [
  { id: 1, name: "小明", age: 20 },
  { id: 2, name: "小美", age: 22 },
  { id: 3, name: "阿華", age: 25 },
];


export default function BasicTable() {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>姓名</TableCell>
            <TableCell>年齡</TableCell>
          </TableRow>
        </TableHead>


        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id}>
              <TableCell>{row.id}</TableCell>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.age}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

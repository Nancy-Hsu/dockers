// src/components/DataTablePro.tsx
import { useState, useMemo } from "react";
import {
  Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, Paper, Checkbox, TableSortLabel, TablePagination,
  TextField, Button, Box, Dialog, DialogTitle, DialogContent,
  DialogActions, Alert,Snackbar
} from "@mui/material";


type User = {
  id: number;
  name: string;
  age: number;
};


export default function DataTablePro2() {
  // -----------------------------
  // 初始資料
  // -----------------------------
  //生成15筆初始資料
  const initialRows: User[] = Array.from({ length: 15 }, (_, i) => ({
    id: i + 1,
    name: `使用者${i + 1}`,
    age: 20 + (i % 10),
  }));

  const [rows, setRows] = useState<User[]>(initialRows);


  // -----------------------------
  // Snackbar 狀態
  // -----------------------------
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    type: "success" | "error";
    action?: () => void; // 用於 Undo
  }>({
    open: false,
    message: "",
    type: "success",
  });


  const showSnackbar = (
    message: string,
    type: "success" | "error" = "success",
    action?: () => void
  ) => {
    setSnackbar({ open: true, message, type, action });
  };


  const closeSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };



  // -----------------------------
  // 搜尋
  // -----------------------------
  const [search, setSearch] = useState("");


  const filteredRows = useMemo(() => {
    return rows.filter((row) =>
      row.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [rows, search]);


  // -----------------------------
  // 排序（多欄位）
  // -----------------------------
  const [orderBy, setOrderBy] = useState<keyof User>("age");
  const [order, setOrder] = useState<"asc" | "desc">("asc");


  const sortedRows = useMemo(() => {
    return [...filteredRows].sort((a, b) => {
      const valA = a[orderBy];
      const valB = b[orderBy];
      if (order === "asc") return valA > valB ? 1 : -1;
      return valA < valB ? 1 : -1;
    });
  }, [filteredRows, order, orderBy]);


  const handleSort = (column: keyof User) => {
    if (orderBy === column) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setOrderBy(column);
      setOrder("asc");
    }
  };


  // -----------------------------
  // 分頁
  // -----------------------------
  const [page, setPage] = useState(0);
  const rowsPerPage = 5;


  const paginatedRows = sortedRows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );


  // -----------------------------
  // 選取列
  // -----------------------------
  const [selected, setSelected] = useState<number[]>([]);


  const toggleSelect = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };


  // -----------------------------
  // CRUD：新增資料
  // -----------------------------
  const [newName, setNewName] = useState("");
  const [newAge, setNewAge] = useState<number | "">("");

  // -----------------------------
  // 新增資料（含錯誤驗證）
  // -----------------------------
  const addRow = () => {
    if (!newName.trim()) {
      showSnackbar("姓名不能為空！", "error");
      return;
    }
    if (!newAge || newAge <= 0) {
      showSnackbar("年齡必須大於 0！", "error");
      return;
    }


    const newRow: User = {
      id: rows.length + 1,
      name: newName,
      age: Number(newAge),
    };


    setRows([...rows, newRow]);
    setNewName("");
    setNewAge("");


    showSnackbar("新增成功！");
  };


  // -----------------------------
  // CRUD：編輯資料（Dialog）
  // -----------------------------
  const [editRow, setEditRow] = useState<User | null>(null);


  const openEdit = (row: User) => setEditRow(row);
  const closeEdit = () => setEditRow(null);


  // -----------------------------
  // 編輯資料（含錯誤驗證）
  // -----------------------------
  const saveEdit = () => {
    if (!editRow?.name.trim()) {
      showSnackbar("姓名不能為空！", "error");
      return;
    }
    if (!editRow.age || editRow.age <= 0) {
      showSnackbar("年齡必須大於 0！", "error");
      return;
    }

    setRows(rows.map((r) => (r.id === editRow.id ? editRow : r)));
    closeEdit();

    showSnackbar("修改成功！");
  };


  // -----------------------------
  // CRUD：刪除選取列
  // -----------------------------
  // -----------------------------
  // 刪除 + Undo
  // -----------------------------
  const deleteSelected = () => {
    const deletedRows = rows.filter((row) => selected.includes(row.id));
    const remaining = rows.filter((row) => !selected.includes(row.id));


    setRows(remaining);
    setSelected([]);
    
    // Undo callback
    showSnackbar("刪除成功！", "success", () => {  
      setRows((prev) => [...prev, ...deletedRows]);
    });
  };


  return (
    <Box sx={{ padding: 2 }}>
      {/* ----------------------------- */}
      {/* Alert 區域 */}
      {/* ----------------------------- */}
      {/*alert && (
        <Alert severity={alert.type} sx={{ marginBottom: 2 }}>
          {alert.message}
        </Alert>
      )*/}


      {/* ----------------------------- */}
      {/* 搜尋 + 新增 + 刪除 */}
      {/* ----------------------------- */}
      <Box sx={{ display: "flex", gap: 2, marginBottom: 2 }}>
        <TextField
          label="搜尋姓名"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />


        <TextField
          label="姓名"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />


        <TextField
          label="年齡"
          type="number"
          value={newAge}
          onChange={(e) => setNewAge(Number(e.target.value))}
        />


        <Button variant="contained" onClick={addRow}>
          新增
        </Button>


        <Button
          variant="outlined"
          color="error"
          onClick={deleteSelected}
          disabled={selected.length === 0}
        >
          刪除選取
        </Button>
      </Box>


      {/* ----------------------------- */}
      {/* 資料表格 */}
      {/* ----------------------------- */}
      <Paper>
        <TableContainer sx={{ maxHeight: 400 }}>
          <Table stickyHeader size="small">
            <TableHead>
              <TableRow>
                <TableCell padding="checkbox"></TableCell>


                <TableCell sortDirection={orderBy === "name" ? order : false}>
                  <TableSortLabel
                    active={orderBy === "name"}
                    direction={order}
                    onClick={() => handleSort("name")}
                  >
                    姓名
                  </TableSortLabel>
                </TableCell>


                <TableCell sortDirection={orderBy === "age" ? order : false}>
                  <TableSortLabel
                    active={orderBy === "age"}
                    direction={order}
                    onClick={() => handleSort("age")}
                  >
                    年齡
                  </TableSortLabel>
                </TableCell>


                <TableCell>操作</TableCell>
              </TableRow>
            </TableHead>


            <TableBody>
              {paginatedRows.map((row) => (
                <TableRow key={row.id}>
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={selected.includes(row.id)}
                      onChange={() => toggleSelect(row.id)}
                    />
                  </TableCell>


                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.age}</TableCell>


                  <TableCell>
                    <Button size="small" onClick={() => openEdit(row)}>
                      編輯
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>


        {/* ----------------------------- */}
        {/* 分頁 */}
        {/* ----------------------------- */}
        <TablePagination
          component="div"
          count={sortedRows.length}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPageOptions={[rowsPerPage]}
        />
      </Paper>


      {/* ----------------------------- */}
      {/* 編輯 Dialog */}
      {/* ----------------------------- */}
      <Dialog open={!!editRow} onClose={closeEdit}>
        <DialogTitle>編輯資料</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            label="姓名"
            value={editRow?.name || ""}
            onChange={(e) =>
              setEditRow((prev) => prev && { ...prev, name: e.target.value })
            }
          />
          <TextField
            label="年齡"
            type="number"
            value={editRow?.age || ""}
            onChange={(e) =>
              setEditRow((prev) => prev && { ...prev, age: Number(e.target.value) })
            }
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={closeEdit}>取消</Button>
          <Button variant="contained" onClick={saveEdit}>
            儲存
          </Button>
        </DialogActions>
      </Dialog>
      {/* ----------------------------- */}
      {/* Snackbar（含 Undo） */}
      {/* ----------------------------- */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={closeSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snackbar.type}
          action={
            snackbar.action && (
              <Button
                color="inherit"
                size="small"
                onClick={() => {
                  snackbar.action?.();
                  closeSnackbar();
                }}
              >
                Undo
              </Button>
            )
          }
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

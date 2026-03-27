// src/components/ProductTableCrud.tsx
import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Checkbox,
  TableSortLabel,
  TablePagination,
  TextField,
  Button,
  Box,
  Snackbar,
  Alert,
  IconButton,
  Chip,
  CircularProgress,
  Tooltip,
} from "@mui/material";
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  Refresh as RefreshIcon,
} from "@mui/icons-material";
import {
  getAllProducts,
  deleteProduct,
  createProduct,
  type ProductReadDto,
  type ProductCreateDto,
} from "../api/useProductsApi";


export default function ProductTableCrud() {
  const navigate = useNavigate();


  // -----------------------------
  // 資料狀態
  // -----------------------------
  const [rows, setRows] = useState<ProductReadDto[]>([]);
  const [loading, setLoading] = useState(false);


  // -----------------------------
  // Snackbar 狀態（支援 Undo）
  // -----------------------------
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    type: "success" | "error" | "info";
    undoAction?: () => void; // Undo 功能
  }>({
    open: false,
    message: "",
    type: "success",
  });


  const showSnackbar = (
    message: string,
    type: "success" | "error" | "info" = "success",
    undoAction?: () => void
  ) => {
    setSnackbar({ open: true, message, type, undoAction });
  };


  const closeSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };


  // -----------------------------
  // 載入資料
  // -----------------------------
  const loadData = async () => {
    setLoading(true);
    const result = await getAllProducts();
    setLoading(false);


    if (result.success) {
      setRows(result.data);
    } else {
      showSnackbar(result.error.message, "error");
    }
  };


  useEffect(() => {
    loadData();
  }, []);


  // -----------------------------
  // 搜尋
  // -----------------------------
  const [search, setSearch] = useState("");


  const filteredRows = useMemo(() => {
    return rows.filter(
      (row) =>
        row.productName?.toLowerCase().includes(search.toLowerCase()) ||
        row.securityID?.toLowerCase().includes(search.toLowerCase()) ||
        row.category?.toLowerCase().includes(search.toLowerCase()) ||
        row.supplier?.toLowerCase().includes(search.toLowerCase())
    );
  }, [rows, search]);


  // -----------------------------
  // 排序
  // -----------------------------
  const [orderBy, setOrderBy] = useState<keyof ProductReadDto>("productID");
  const [order, setOrder] = useState<"asc" | "desc">("asc");


  const sortedRows = useMemo(() => {
    return [...filteredRows].sort((a, b) => {
      const valA = a[orderBy];
      const valB = b[orderBy];
      if (valA === null || valA === undefined) return 1;
      if (valB === null || valB === undefined) return -1;
      if (order === "asc") return valA > valB ? 1 : -1;
      return valA < valB ? 1 : -1;
    });
  }, [filteredRows, order, orderBy]);


  const handleSort = (column: keyof ProductReadDto) => {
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
  const rowsPerPage = 10;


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


  const toggleSelectAll = () => {
    if (selected.length === paginatedRows.length) {
      setSelected([]);
    } else {
      setSelected(paginatedRows.map((row) => row.productID));
    }
  };


  // -----------------------------
  // CRUD：刪除單一產品（支援 Undo）
  // -----------------------------
  const handleDelete = async (product: ProductReadDto) => {
    // 保存備份用於 Undo
    const backup = product;
    const originalRows = [...rows];


    // 樂觀更新 UI
    setRows(rows.filter((r) => r.productID !== product.productID));


    const result = await deleteProduct(product.productID);


    if (result.success) {
      showSnackbar(
        `已刪除產品: ${product.productName}`,
        "info",
        async () => {
          // Undo 功能：重新新增產品
          const createDto: ProductCreateDto = {
            productName: backup.productName || "",
            securityID: backup.securityID || "",
            supplierID: null,
            categoryID: null,
            unitPrice: backup.unitPrice,
            unitsInStock: null,
            unitsOnOrder: null,
            reorderLevel: null,
            discontinued: false,
          };
         
          const undoResult = await createProduct(createDto);
          if (undoResult.success) {
            loadData(); // 重新載入資料
            showSnackbar("已復原刪除操作", "success");
          } else {
            setRows(originalRows); // 恢復原始資料
            showSnackbar("復原失敗", "error");
          }
        }
      );
    } else {
      // 刪除失敗，恢復資料
      setRows(originalRows);
      showSnackbar(result.error.message, "error");
    }
  };


  // -----------------------------
  // CRUD：批次刪除選取列
  // -----------------------------
  const deleteSelected = async () => {
    if (selected.length === 0) return;


    const confirmed = window.confirm(`確定要刪除 ${selected.length} 個產品嗎？`);
    if (!confirmed) return;


    setLoading(true);
    let successCount = 0;
    let errorCount = 0;


    for (const id of selected) {
      const result = await deleteProduct(id);
      if (result.success) {
        successCount++;
      } else {
        errorCount++;
      }
    }


    setLoading(false);
    setSelected([]);
    loadData();


    if (errorCount === 0) {
      showSnackbar(`成功刪除 ${successCount} 個產品`, "success");
    } else {
      showSnackbar(
        `刪除完成：成功 ${successCount}，失敗 ${errorCount}`,
        "error"
      );
    }
  };


  // -----------------------------
  // 導航到新增/編輯頁面
  // -----------------------------
  const handleAdd = () => {
    navigate("/products/create");
  };


  const handleEdit = (id: number) => {
    navigate(`/products/edit/${id}`);
  };


  return (
    <Box sx={{ padding: 2 }}>
      {/* ----------------------------- */}
      {/* 搜尋 + 新增 + 刪除 */}
      {/* ----------------------------- */}
      <Box sx={{ display: "flex", gap: 2, marginBottom: 2, flexWrap: "wrap" }}>
        <TextField
          label="搜尋產品"
          placeholder="名稱、安全ID、類別、供應商"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ flexGrow: 1, minWidth: 300 }}
        />


        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAdd}
        >
          新增產品
        </Button>


        <Button
          variant="outlined"
          color="error"
          startIcon={<DeleteIcon />}
          onClick={deleteSelected}
          disabled={selected.length === 0 || loading}
        >
          刪除選取 ({selected.length})
        </Button>


        <IconButton onClick={loadData} disabled={loading}>
          <RefreshIcon />
        </IconButton>
      </Box>


      {/* ----------------------------- */}
      {/* 資料表格 */}
      {/* ----------------------------- */}
      <Paper>
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", p: 3 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <TableContainer sx={{ maxHeight: 500 }}>
              <Table stickyHeader size="small">
                <TableHead>
                  <TableRow>
                    <TableCell padding="checkbox">
                      <Checkbox
                        indeterminate={
                          selected.length > 0 &&
                          selected.length < paginatedRows.length
                        }
                        checked={
                          paginatedRows.length > 0 &&
                          selected.length === paginatedRows.length
                        }
                        onChange={toggleSelectAll}
                      />
                    </TableCell>


                    <TableCell
                      sortDirection={orderBy === "productID" ? order : false}
                    >
                      <TableSortLabel
                        active={orderBy === "productID"}
                        direction={order}
                        onClick={() => handleSort("productID")}
                      >
                        ID
                      </TableSortLabel>
                    </TableCell>


                    <TableCell
                      sortDirection={orderBy === "productName" ? order : false}
                    >
                      <TableSortLabel
                        active={orderBy === "productName"}
                        direction={order}
                        onClick={() => handleSort("productName")}
                      >
                        產品名稱
                      </TableSortLabel>
                    </TableCell>


                    <TableCell>安全 ID</TableCell>


                    <TableCell
                      sortDirection={orderBy === "category" ? order : false}
                    >
                      <TableSortLabel
                        active={orderBy === "category"}
                        direction={order}
                        onClick={() => handleSort("category")}
                      >
                        類別
                      </TableSortLabel>
                    </TableCell>


                    <TableCell
                      sortDirection={orderBy === "supplier" ? order : false}
                    >
                      <TableSortLabel
                        active={orderBy === "supplier"}
                        direction={order}
                        onClick={() => handleSort("supplier")}
                      >
                        供應商
                      </TableSortLabel>
                    </TableCell>


                    <TableCell
                      align="right"
                      sortDirection={orderBy === "unitPrice" ? order : false}
                    >
                      <TableSortLabel
                        active={orderBy === "unitPrice"}
                        direction={order}
                        onClick={() => handleSort("unitPrice")}
                      >
                        單價
                      </TableSortLabel>
                    </TableCell>


                    <TableCell align="center">操作</TableCell>
                  </TableRow>
                </TableHead>


                <TableBody>
                  {paginatedRows.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} align="center">
                        {search ? "沒有符合的搜尋結果" : "目前沒有產品資料"}
                      </TableCell>
                    </TableRow>
                  ) : (
                    paginatedRows.map((row) => (
                      <TableRow
                        key={row.productID}
                        hover
                        selected={selected.includes(row.productID)}
                      >
                        <TableCell padding="checkbox">
                          <Checkbox
                            checked={selected.includes(row.productID)}
                            onChange={() => toggleSelect(row.productID)}
                          />
                        </TableCell>


                        <TableCell>
                          <Chip
                            label={row.productID}
                            size="small"
                            color="primary"
                          />
                        </TableCell>


                        <TableCell>
                          <strong>{row.productName || "-"}</strong>
                        </TableCell>


                        <TableCell>
                          <Chip
                            label={row.securityID || "-"}
                            size="small"
                            variant="outlined"
                          />
                        </TableCell>


                        <TableCell>{row.category || "-"}</TableCell>
                        <TableCell>{row.supplier || "-"}</TableCell>


                        <TableCell align="right">
                          {row.unitPrice !== null
                            ? `$${row.unitPrice.toFixed(2)}`
                            : "-"}
                        </TableCell>


                        <TableCell align="center">
                          <Tooltip title="編輯">
                            <IconButton
                              size="small"
                              color="primary"
                              onClick={() => handleEdit(row.productID)}
                            >
                              <EditIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="刪除">
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => handleDelete(row)}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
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
              labelRowsPerPage="每頁顯示："
              labelDisplayedRows={({ from, to, count }) =>
                `${from}-${to} / 共 ${count} 筆`
              }
            />
          </>
        )}
      </Paper>


      {/* ----------------------------- */}
      {/* Snackbar 通知（支援 Undo） */}
      {/* ----------------------------- */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={closeSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        action={
          snackbar.undoAction && (
            <Button
              color="inherit"
              size="small"
              onClick={() => {
                snackbar.undoAction?.();
                closeSnackbar();
              }}
            >
              復原
            </Button>
          )
        }
      >
        <Alert
          onClose={closeSnackbar}
          severity={snackbar.type}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

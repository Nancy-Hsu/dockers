// src/App4.tsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Box,
  Container,
  Button,
  useMediaQuery,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";


import SortableTable from "./components/SortableTable";
import SelectableTable from "./components/SelectableTable";
import DenseTable from "./components/DenseTable";
import CrudTable from "./components/CrudTable";
import StickyHeaderTable from "./components/StickyHeaderTable";
import PaginatedTable from "./components/PaginatedTable";
import DataTablePro from "./components/DataTablePro";
import DataTablePro2 from "./components/DataTablePro2";
import DataGridX from "./components/DataGridX";
export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);


  // 判斷是否為桌面版
  const isDesktop = useMediaQuery("(min-width: 768px)");


  const menuItems = [
    { label: "Sortable Table", path: "/sortable" },
    { label: "Selectable Table", path: "/selectable" },
    { label: "Dense Table", path: "/dense" },
    { label: "CRUD Table", path: "/crud" },
    { label: "Sticky Header", path: "/sticky" },
    { label: "Pagination Table", path: "/pagination" },
    { label: "DataTable Pro", path: "/data-table-pro" },
    { label: "DataTable Pro(Snackbar)", path: "/datatablepro2" },
    { label: "DataGrid X", path: "/datagridx" },
  ];


  return (
    <BrowserRouter>
      {/* ------------------------------ */}
      {/* AppBar */}
      {/* ------------------------------ */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            MUI Table Demo
          </Typography>


          {/* 桌面版：顯示按鈕 */}
          {isDesktop ? (
            <>
              {menuItems.map((item) => (
                <Button
                  key={item.path}
                  color="inherit"
                  component={Link}
                  to={item.path}
                >
                  {item.label}
                </Button>
              ))}
            </>
          ) : (
            /* 手機版：顯示漢堡選單 */
            <IconButton
              color="inherit"
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>


      {/* ------------------------------ */}
      {/* Drawer（手機版） */}
      {/* ------------------------------ */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 250 }}>
          <List>
            {menuItems.map((item) => (
              <ListItemButton
                key={item.path}
                component={Link}
                to={item.path}
                onClick={() => setDrawerOpen(false)}
              >
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>


      {/* ------------------------------ */}
      {/* 主內容區域 */}
      {/* ------------------------------ */}
      <Container sx={{ marginTop: 4 }}>
        <Routes>
          <Route path="/sortable" element={<SortableTable />} />
          <Route path="/selectable" element={<SelectableTable />} />
          <Route path="/dense" element={<DenseTable />} />
          <Route path="/crud" element={<CrudTable />} />
          <Route path="/sticky" element={<StickyHeaderTable />} />
          <Route path="/pagination" element={<PaginatedTable />} />
          <Route path="/data-table-pro" element={<DataTablePro />} />
          <Route path="/datatablepro2" element={<DataTablePro2 />} />
          <Route path="/datagridx" element={<DataGridX />} />


          {/* 預設頁面 */}
          <Route
            path="*"
            element={
              <Box sx={{ padding: 2 }}>
                <Typography variant="h5">
                  請從上方選單選擇一個 Table 範例
                </Typography>
              </Box>
            }
          />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}



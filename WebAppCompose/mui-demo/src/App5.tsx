// src/App5.tsx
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
  Divider,
  ListItemIcon,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import TableChartIcon from "@mui/icons-material/TableChart";
import AddBoxIcon from "@mui/icons-material/AddBox";
import { useState } from "react";

// 導入頁面元件
import ProductTableCrud from "./components/ProductTableCrud";
import ProductFormPageCrud from "./pages/ProductFormPageCrud";
import ProductOrdersListView from "./pages/ProductOrdersListView";


export default function App5() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 900px)");

  const menuItems = [
    { label: "首頁", path: "/", icon: <HomeIcon /> },
    { label: "產品列表", path: "/products", icon: <TableChartIcon /> },
    { label: "新增產品", path: "/products/create", icon: <AddBoxIcon /> },
    { label: "產品訂單列表", path: "/product-orders", icon: <TableChartIcon /> },
  ];

  return (
    <BrowserRouter>
      <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        {/* ------------------------------ */}
        {/* AppBar */}
        {/* ------------------------------ */}
        <AppBar position="sticky" elevation={2}>
          <Toolbar>
            {/* 手機版：漢堡選單 */}
            {!isDesktop && (
              <IconButton
                color="inherit"
                edge="start"
                onClick={() => setDrawerOpen(true)}
                sx={{ mr: 2 }}
              >
                <MenuIcon />
              </IconButton>
            )}

            {/* Logo / 標題 */}
            <Typography
              variant="h6"
              component={Link}
              to="/"
              sx={{
                flexGrow: 1,
                textDecoration: "none",
                color: "inherit",
                fontWeight: 600,
              }}
            >
              產品管理系統 (React+MUI)
            </Typography>

            {/* 桌面版：導航按鈕 */}
            {isDesktop && (
              <Box sx={{ display: "flex", gap: 1 }}>
                {menuItems.map((item) => (
                  <Button
                    key={item.path}
                    color="inherit"
                    component={Link}
                    to={item.path}
                    startIcon={item.icon}
                    sx={{
                      "&:hover": {
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                ))}
              </Box>
            )}
          </Toolbar>
        </AppBar>

        {/* ------------------------------ */}
        {/* Drawer（手機版側邊選單） */}
        {/* ------------------------------ */}
        <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
          <Box sx={{ width: 250 }}>
            <Box sx={{ p: 2, bgcolor: "primary.main", color: "white" }}>
              <Typography variant="h6">選單</Typography>
            </Box>
            <Divider />
            <List>
              {menuItems.map((item) => (
                <ListItemButton
                  key={item.path}
                  component={Link}
                  to={item.path}
                  onClick={() => setDrawerOpen(false)}
                >
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              ))}
            </List>
          </Box>
        </Drawer>

        {/* ------------------------------ */}
        {/* 主內容區域 */}
        {/* ------------------------------ */}
        <Box component="main" sx={{ flexGrow: 1, bgcolor: "grey.50" }}>
          <Container maxWidth="xl" sx={{ py: 4 }}>
            <Routes>
              {/* 首頁 */}
              <Route path="/" element={<ProductTableCrud />} />

              {/* 產品列表（DataTable with CRUD） */}
              <Route path="/products" element={<ProductTableCrud />} />

              {/* 新增產品表單 */}
              <Route path="/products/create" element={<ProductFormPageCrud />} />

              {/* 編輯產品表單 */}
              <Route path="/products/edit/:id" element={<ProductFormPageCrud />} />

              {/* 產品訂單列表 */}
              <Route path="/product-orders" element={<ProductOrdersListView />} />

              {/* 404 頁面 */}
              <Route
                path="*"
                element={
                  <Box sx={{ textAlign: "center", py: 8 }}>
                    <Typography variant="h4" gutterBottom>
                      404 - 找不到頁面
                    </Typography>
                    <Button component={Link} to="/" variant="contained" sx={{ mt: 2 }}>
                      返回首頁
                    </Button>
                  </Box>
                }
              />
            </Routes>
          </Container>
        </Box>

        {/* ------------------------------ */}
        {/* Footer */}
        {/* ------------------------------ */}
        <Box
          component="footer"
          sx={{
            py: 2,
            px: 2,
            mt: "auto",
            bgcolor: "grey.200",
            borderTop: 1,
            borderColor: "divider",
          }}
        >
          <Typography variant="body2" color="text.secondary" align="center">
            © 2026 產品管理系統 - AXIOS + Zod + React Hook Form + MUI
          </Typography>
        </Box>
      </Box>
    </BrowserRouter>
  );
}

// src/pages/ProductOrdersListView.tsx
import {
  Box,
  List,
  Paper,
  Snackbar,
  Alert,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Badge,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Skeleton,
} from "@mui/material";


import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { styled } from "@mui/material/styles";


import { useEffect, useState, useRef } from "react";
import { getProductOrders } from "../api/useProductsApi";
import { exportExcel, exportCsv, exportPdf } from "../utils/exporter";


import { Chart, registerables } from "chart.js";
Chart.register(...registerables);


// -----------------------------
// 圖表分析元件（Bar / Pie / Line）
// -----------------------------
function ChartAnalysis({ filteredOrders }: { filteredOrders: any[] }) {
  const barRef = useRef<HTMLCanvasElement | null>(null);
  const pieRef = useRef<HTMLCanvasElement | null>(null);
  const lineRef = useRef<HTMLCanvasElement | null>(null);


  useEffect(() => {
    if (!filteredOrders || filteredOrders.length === 0) return;


    const barCtx = barRef.current?.getContext("2d");
    const pieCtx = pieRef.current?.getContext("2d");
    const lineCtx = lineRef.current?.getContext("2d");
    if (!barCtx || !pieCtx || !lineCtx) return;


    const productLabels = filteredOrders.map((o) => o.productName);
    const productCounts = filteredOrders.map((o) => o.orders.length);


    const barChart = new Chart(barCtx, {
      type: "bar",
      data: {
        labels: productLabels,
        datasets: [
          {
            label: "各產品訂單筆數",
            data: productCounts,
            backgroundColor: "#42A5F5",
          },
        ],
      },
      options: { responsive: true, maintainAspectRatio: false },
    });


    const categoryMap = new Map<string, number>();
    filteredOrders.forEach((item) => {
      let total = 0;
      item.orders.forEach((o: any) => {
        total += o.quantity * o.unitPrice * (1 - o.discount);
      });
      categoryMap.set(
        item.category ?? "未分類",
        (categoryMap.get(item.category ?? "未分類") || 0) + total
      );
    });


    const pieChart = new Chart(pieCtx, {
      type: "pie",
      data: {
        labels: [...categoryMap.keys()],
        datasets: [
          {
            label: "分類金額占比",
            data: [...categoryMap.values()],
            backgroundColor: ["#42A5F5", "#66BB6A", "#FFA726", "#AB47BC"],
          },
        ],
      },
      options: { responsive: true, maintainAspectRatio: false },
    });


    const dateMap = new Map<string, number>();
    filteredOrders.forEach((item) => {
      item.orders.forEach((o: any) => {
        const subtotal = o.quantity * o.unitPrice * (1 - o.discount);
        dateMap.set(o.orderDate, (dateMap.get(o.orderDate) || 0) + subtotal);
      });
    });


    const lineChart = new Chart(lineCtx, {
      type: "line",
      data: {
        labels: [...dateMap.keys()],
        datasets: [
          {
            label: "每日訂單金額趨勢",
            data: [...dateMap.values()],
            borderColor: "#EF5350",
            fill: false,
          },
        ],
      },
      options: { responsive: true, maintainAspectRatio: false },
    });


    return () => {
      barChart.destroy();
      pieChart.destroy();
      lineChart.destroy();
    };
  }, [filteredOrders]);


  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        📊 圖表分析
      </Typography>


      <Box sx={{ height: 260, mb: 4 }}>
        <Typography variant="subtitle1">各產品訂單筆數</Typography>
        <canvas ref={barRef} />
      </Box>


      <Box sx={{ height: 260, mb: 4 }}>
        <Typography variant="subtitle1">分類金額占比</Typography>
        <canvas ref={pieRef} />
      </Box>


      <Box sx={{ height: 260, mb: 4 }}>
        <Typography variant="subtitle1">每日訂單金額趨勢</Typography>
        <canvas ref={lineRef} />
      </Box>
    </Box>
  );
}


// -----------------------------
// Skeleton：表格骨架 + 圖表骨架
// -----------------------------
function TableSkeleton() {
  return (
    <Box sx={{ p: 2 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Skeleton
          key={i}
          variant="rectangular"
          height={60}
          sx={{ mb: 1, borderRadius: 1 }}
        />
      ))}
    </Box>
  );
}


function ChartSkeleton() {
  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        📊 圖表分析
      </Typography>


      <Skeleton variant="rectangular" height={260} sx={{ mb: 4, borderRadius: 2 }} />
      <Skeleton variant="rectangular" height={260} sx={{ mb: 4, borderRadius: 2 }} />
      <Skeleton variant="rectangular" height={260} sx={{ mb: 4, borderRadius: 2 }} />
    </Box>
  );
}


// -----------------------------
// 客製化 Accordion
// -----------------------------
const StyledAccordion = styled(Accordion)(({ theme }) => ({
  marginBottom: theme.spacing(1),
  borderRadius: 8,
  overflow: "hidden",
  "&:before": {
    display: "none",
  },
}));


const StyledAccordionSummary = styled(AccordionSummary)(() => ({
  backgroundColor: "#f5f5f5",
  "&:hover": {
    backgroundColor: "#e8e8e8",
  },
  "&.Mui-expanded": {
    backgroundColor: "#dfe8ff",
  },
}));


const StyledAccordionDetails = styled(AccordionDetails)(({ theme }) => ({
  backgroundColor: "#ffffff",
  padding: theme.spacing(2),
}));


const btnStyle: React.CSSProperties = {
  padding: "6px 12px",
  background: "#2e7d32",
  color: "white",
  borderRadius: 4,
  border: "none",
  cursor: "pointer",
  height: 40,
};


// -----------------------------
// 主元件
// -----------------------------
export default function ProductOrdersListView() {
  const [orders, setOrders] = useState<any[]>([]);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [expandedAll, setExpandedAll] = useState(false);


  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);


  const [sortField, setSortField] = useState("total"); // total | name | category
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [sortByOrderCount, setSortByOrderCount] = useState<
    "asc" | "desc" | "none"
  >("none");


  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");


  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"table" | "chart">("table");


  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    type: "success" as "success" | "error",
  });


  const showSnackbar = (message: string, type: "success" | "error") =>
    setSnackbar({ open: true, message, type });


  const closeSnackbar = () =>
    setSnackbar((prev) => ({ ...prev, open: false }));


  // 載入 ProductOrders
  const loadData = async () => {
    setLoading(true);
    const res = await getProductOrders();
    if (res.success) {
      setOrders(res.data);
    } else {
      showSnackbar(res.error.message, "error");
    }
    setLoading(false);
  };


  useEffect(() => {
    loadData();
  }, []);


  // 格式化日期
  const formatDate = (dateString: string) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString();
  };


  // 取得分類選項
  const categories = [...new Set(orders.map((o) => o.category ?? "未分類"))];


  // 搜尋 + 多選分類 + 日期篩選 + 多條件排序 + 訂單筆數排序
  const filteredOrders = orders
    .filter((item) =>
      item.productName?.toLowerCase().includes(search.toLowerCase())
    )
    .filter((item) => {
      if (selectedCategories.length === 0) return true;
      return selectedCategories.includes(item.category ?? "未分類");
    })
    .filter((item) => {
      if (!startDate && !endDate) return true;


      return item.orders.some((o: any) => {
        const d = new Date(o.orderDate);
        const s = startDate ? new Date(startDate) : null;
        const e = endDate ? new Date(endDate) : null;


        if (s && d < s) return false;
        if (e && d > e) return false;
        return true;
      });
    })
    .sort((a, b) => {
      const totalA = a.orders?.reduce(
        (s: number, o: any) =>
          s + o.quantity * o.unitPrice * (1 - o.discount),
        0
      );
      const totalB = b.orders?.reduce(
        (s: number, o: any) =>
          s + o.quantity * o.unitPrice * (1 - o.discount),
        0
      );


      if (sortByOrderCount !== "none") {
        const countA = a.orders?.length ?? 0;
        const countB = b.orders?.length ?? 0;


        if (countA < countB) return sortByOrderCount === "asc" ? -1 : 1;
        if (countA > countB) return sortByOrderCount === "asc" ? 1 : -1;
      }


      if (sortField === "category") {
        if (a.category < b.category) return sortOrder === "asc" ? -1 : 1;
        if (a.category > b.category) return sortOrder === "asc" ? 1 : -1;
      }


      if (sortField === "total") {
        if (totalA < totalB) return sortOrder === "asc" ? -1 : 1;
        if (totalA > totalB) return sortOrder === "asc" ? 1 : -1;
      }


      if (sortField === "name") {
        if (a.productName < b.productName)
          return sortOrder === "asc" ? -1 : 1;
        if (a.productName > b.productName)
          return sortOrder === "asc" ? 1 : -1;
      }


      return 0;
    });


  // 所有產品的訂單總金額
  const grandTotal = filteredOrders.reduce((sum, item) => {
    const productTotal = item.orders?.reduce(
      (s: number, o: any) =>
        s + o.quantity * o.unitPrice * (1 - o.discount),
      0
    );
    return sum + (productTotal ?? 0);
  }, 0);


  // 展開全部 / 收合全部
  const toggleExpandAll = () => {
    setExpandedAll(!expandedAll);
    setExpanded(!expandedAll ? -1 : null);
  };


  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Product Orders 列表
      </Typography>


      {/* 卡片式 Tabs */}
      <ToggleButtonGroup
        value={tab}
        exclusive
        onChange={(_, v) => v && setTab(v)}
        sx={{ mb: 3 }}
      >
        <ToggleButton value="table">表格檢視</ToggleButton>
        <ToggleButton value="chart">圖表分析</ToggleButton>
      </ToggleButtonGroup>


      {tab === "table" && (
        <>
          {/* 控制列：搜尋 / 篩選 / 排序 / 匯出 */}
          <Box sx={{ display: "flex", gap: 2, mb: 2, flexWrap: "wrap" }}>
            <TextField
              label="搜尋產品名稱"
              size="small"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />


            {/* 多選分類 */}
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              <Typography variant="subtitle2">分類（可多選）</Typography>
              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                {categories.map((c) => (
                  <label
                    key={c}
                    style={{ display: "flex", alignItems: "center", gap: 4 }}
                  >
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(c)}
                      onChange={() => {
                        setSelectedCategories((prev) =>
                          prev.includes(c)
                            ? prev.filter((x) => x !== c)
                            : [...prev, c]
                        );
                      }}
                    />
                    {c}
                  </label>
                ))}
              </Box>
            </Box>


            <TextField
              label="開始日期"
              type="date"
              size="small"
              InputLabelProps={{ shrink: true }}
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />


            <TextField
              label="結束日期"
              type="date"
              size="small"
              InputLabelProps={{ shrink: true }}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />


            <TextField
              select
              label="排序欄位"
              size="small"
              SelectProps={{ native: true }}
              value={sortField}
              onChange={(e) => setSortField(e.target.value)}
            >
              <option value="total">訂單總金額</option>
              <option value="name">產品名稱</option>
              <option value="category">分類</option>
            </TextField>


            <TextField
              select
              label="排序方向"
              size="small"
              SelectProps={{ native: true }}
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as any)}
            >
              <option value="desc">大 → 小</option>
              <option value="asc">小 → 大</option>
            </TextField>


            <TextField
              select
              label="訂單筆數排序"
              size="small"
              SelectProps={{ native: true }}
              value={sortByOrderCount}
              onChange={(e) => setSortByOrderCount(e.target.value as any)}
            >
              <option value="none">不排序</option>
              <option value="desc">多 → 少</option>
              <option value="asc">少 → 多</option>
            </TextField>


            <button
              style={{
                ...btnStyle,
                background: expandedAll ? "#888" : "#1976d2",
              }}
              onClick={toggleExpandAll}
            >
              {expandedAll ? "收合全部" : "展開全部"}
            </button>


            <button
              style={btnStyle}
              onClick={() => {
                exportExcel(filteredOrders, formatDate);
                showSnackbar("Excel 匯出完成", "success");
              }}
            >
              匯出 Excel
            </button>


            <button
              style={btnStyle}
              onClick={() => {
                exportCsv(filteredOrders, formatDate);
                showSnackbar("CSV 匯出完成", "success");
              }}
            >
              匯出 CSV
            </button>


            <button
              style={btnStyle}
              onClick={() => {
                exportPdf(filteredOrders, formatDate);
                showSnackbar("PDF 匯出完成", "success");
              }}
            >
              匯出 PDF
            </button>
          </Box>


          {/* 所有產品的訂單總金額 */}
          <Typography variant="h6" sx={{ mb: 2, color: "green" }}>
            所有產品的訂單總金額：{grandTotal.toFixed(2)}
          </Typography>


          <Paper>
            {loading ? (
              <TableSkeleton />
            ) : (
              <List>
                {filteredOrders.map((item, index) => {
                  const isOpen = expandedAll || expanded === index;


                  const productTotal = item.orders?.reduce(
                    (s: number, o: any) =>
                      s + o.quantity * o.unitPrice * (1 - o.discount),
                    0
                  );


                  return (
                    <StyledAccordion
                      key={index}
                      expanded={isOpen}
                      onChange={() =>
                        expandedAll ? null : setExpanded(isOpen ? null : index)
                      }
                    >
                      <StyledAccordionSummary
                        expandIcon={
                          isOpen ? (
                            <KeyboardArrowDownIcon />
                          ) : (
                            <KeyboardArrowRightIcon />
                          )
                        }
                      >
                        <Badge
                          color="primary"
                          badgeContent={item.orders?.length ?? 0}
                          sx={{ mr: 2 }}
                        >
                          <Typography variant="subtitle1">
                            產品：{item.productName ?? "N/A"}
                          </Typography>
                        </Badge>


                        <Typography variant="body2" sx={{ ml: 2 }}>
                          供應商：{item.supplier ?? "N/A"}　
                          分類：{item.category ?? "N/A"}　
                          單價：{item.unitPrice ?? "N/A"}
                        </Typography>


                        <Typography
                          variant="body1"
                          sx={{ color: "blue", ml: "auto", mr: 2 }}
                        >
                          本產品訂單總金額：{productTotal?.toFixed(2)}
                        </Typography>
                      </StyledAccordionSummary>


                      <StyledAccordionDetails>
                        <Typography variant="subtitle1" sx={{ mb: 1 }}>
                          訂單明細
                        </Typography>


                        <Table size="small">
                          <TableHead>
                            <TableRow>
                              <TableCell>訂單編號</TableCell>
                              <TableCell>訂單日期</TableCell>
                              <TableCell>數量</TableCell>
                              <TableCell>單價</TableCell>
                              <TableCell>折扣</TableCell>
                              <TableCell>小計</TableCell>
                            </TableRow>
                          </TableHead>


                          <TableBody>
                            {item.orders.map((o: any, idx: number) => {
                              const subtotal =
                                o.quantity * o.unitPrice * (1 - o.discount);


                              return (
                                <TableRow key={idx}>
                                  <TableCell>{o.orderID}</TableCell>
                                  <TableCell>{formatDate(o.orderDate)}</TableCell>
                                  <TableCell>{o.quantity}</TableCell>
                                  <TableCell>{o.unitPrice}</TableCell>
                                  <TableCell>{o.discount}</TableCell>
                                  <TableCell>{subtotal.toFixed(2)}</TableCell>
                                </TableRow>
                              );
                            })}
                          </TableBody>
                        </Table>
                      </StyledAccordionDetails>
                    </StyledAccordion>
                  );
                })}
              </List>
            )}
          </Paper>
        </>
      )}


      {tab === "chart" && (
        <>
          {loading ? (
            <ChartSkeleton />
          ) : (
            <ChartAnalysis filteredOrders={filteredOrders} />
          )}
        </>
      )}


      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={closeSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity={snackbar.type}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
}

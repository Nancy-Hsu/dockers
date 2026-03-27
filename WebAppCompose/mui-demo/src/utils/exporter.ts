// src/utils/exporter.ts
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import "../fonts/NotoSansTC-Regular";
import { createChartBase64 } from "./chartUtils.js";

// -----------------------------
// 工具：建立訂單明細 Sheet
// -----------------------------
export function buildOrderSheet(filteredOrders: any[], formatDate: any) {
  const rows: any[] = [];


  filteredOrders.forEach((item) => {
    item.orders.forEach((o: any) => {
      const subtotal = o.quantity * o.unitPrice * (1 - o.discount);


      rows.push({
        產品: item.productName,
        分類: item.category,
        供應商: item.supplier,
        訂單編號: o.orderID,
        訂單日期: formatDate(o.orderDate),
        數量: o.quantity,
        單價: o.unitPrice,
        折扣: o.discount,
        小計: subtotal,
      });
    });
  });


  const ws = XLSX.utils.json_to_sheet(rows);


  // 數字欄位格式化
  const range = XLSX.utils.decode_range(ws["!ref"]!);
  for (let R = range.s.r + 1; R <= range.e.r; R++) {
    ["F", "G", "H", "I"].forEach((col) => {
      const cellRef = `${col}${R + 1}`;
      const cell = ws[cellRef];
      if (cell && typeof cell.v === "number") cell.t = "n";
    });
  }


  return ws;
}


// -----------------------------
// 工具：建立產品統計 Sheet
// -----------------------------
export function buildProductSheet(filteredOrders: any[]) {
  const stats = new Map<
    string,
    { product: string; category: string; supplier: string; count: number; total: number }
  >();


  filteredOrders.forEach((item) => {
    const key = item.productName ?? "N/A";
    if (!stats.has(key)) {
      stats.set(key, {
        product: item.productName,
        category: item.category,
        supplier: item.supplier,
        count: 0,
        total: 0,
      });
    }


    item.orders.forEach((o: any) => {
      const subtotal = o.quantity * o.unitPrice * (1 - o.discount);
      const s = stats.get(key)!;
      s.count += 1;
      s.total += subtotal;
    });
  });


  const rows = Array.from(stats.values()).map((v) => ({
    產品: v.product,
    分類: v.category,
    供應商: v.supplier,
    訂單筆數: v.count,
    總金額: v.total,
  }));


  const ws = XLSX.utils.json_to_sheet(rows);


  // 加總公式
  const range = XLSX.utils.decode_range(ws["!ref"]!);
  const totalRow = range.e.r + 2;
  ws[`E${totalRow}`] = { t: "n", f: `SUM(E2:E${range.e.r + 1})` };


  return ws;
}


// -----------------------------
// 工具：建立總覽 Sheet
// -----------------------------
export function buildOverviewSheet(filteredOrders: any[]) {
  const productCount = new Set(filteredOrders.map((o) => o.productName)).size;
  const orderCount = filteredOrders.reduce((sum, item) => sum + item.orders.length, 0);


  const rows = [
    { 項目: "產品總數", 數值: productCount },
    { 項目: "訂單總筆數", 數值: orderCount },
    { 項目: "所有產品總金額", 數值: "" },
  ];


  const ws = XLSX.utils.json_to_sheet(rows);


  // 第 3 列使用公式連到產品統計 Sheet
  ws["B3"] = { t: "n", f: `產品統計!E${orderCount + 3}` };


  return ws;
}


// -----------------------------
// 匯出 Excel（多工作表 + 自動加總公式）
// -----------------------------
export function exportExcel(filteredOrders: any[], formatDate: any) {
  const wb = XLSX.utils.book_new();


  XLSX.utils.book_append_sheet(wb, buildOrderSheet(filteredOrders, formatDate), "訂單明細");
  XLSX.utils.book_append_sheet(wb, buildProductSheet(filteredOrders), "產品統計");
  XLSX.utils.book_append_sheet(wb, buildOverviewSheet(filteredOrders), "總覽");


  const buffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
  saveAs(new Blob([buffer]), "ProductOrders.xlsx");
}


// -----------------------------
// 匯出 CSV
// -----------------------------
export function exportCsv(filteredOrders: any[], formatDate: any) {
  const rows: any[] = [];


  filteredOrders.forEach((item) => {
    item.orders.forEach((o: any) => {
      const subtotal = o.quantity * o.unitPrice * (1 - o.discount);
      rows.push({
        產品: item.productName,
        分類: item.category,
        供應商: item.supplier,
        訂單編號: o.orderID,
        訂單日期: formatDate(o.orderDate),
        數量: o.quantity,
        單價: o.unitPrice,
        折扣: o.discount,
        小計: subtotal,
      });
    });
  });


  const ws = XLSX.utils.json_to_sheet(rows);
  const csv = XLSX.utils.sheet_to_csv(ws);
  // 加入 UTF‑8 BOM
  const bom = "\uFEFF";
  saveAs(new Blob([bom + csv], { type: "text/csv;charset=utf-8;" }), "ProductOrders.csv");
}


// -----------------------------
// 匯出 PDF
// -----------------------------
export async function exportPdf(filteredOrders: any[], formatDate: any) {
  const doc = new jsPDF({
    unit: "pt",
    format: "a4",
  });


  // ✅ 使用中文字型
  doc.addFont('NotoSansTC-Regular-normal.ttf', 'NotoSansTC-Regular', 'normal');
  doc.setFont("NotoSansTC-Regular");
  doc.setFontSize(12);




  // ✅ 加入 Logo（左上角）
  const logoImg = new Image();
  logoImg.src = "/logo.png"; // ✅ 請確保 logo.png 是有效路徑（可用 base64 或 public 資源）
  doc.addImage(logoImg, "PNG", 40, 20, 60, 30);


  // ✅ 加入標題與日期
  doc.text("產品訂單報表", 120, 40);
  doc.setFontSize(8);
  doc.text(`匯出日期：${formatDate(new Date())}`, 400, 40);


  // ✅ 建立表格資料
  const rows: any[] = [];
  filteredOrders.forEach((item) => {
    item.orders.forEach((o: any) => {
      const subtotal = o.quantity * o.unitPrice * (1 - o.discount);
      rows.push([
        item.productName,
        item.category,
        o.orderID,
        formatDate(o.orderDate),
        o.quantity,
        o.unitPrice,
        o.discount,
        subtotal.toFixed(2),
      ]);
    });
  });


  // ✅ 建立表格（含表頭固定、頁碼）
  autoTable(doc, {
    head: [["產品", "分類", "訂單編號", "訂單日期", "數量", "單價", "折扣", "小計"]],
    body: rows,
    startY: 70,
    styles: { font: "NotoSansTC-Regular", fontStyle: "normal", fontSize: 9 },
    headStyles: { font: "NotoSansTC-Regular", fontStyle: "normal", fontSize: 9, fillColor: [25, 118, 210], textColor: 255 },
    didDrawPage: () => {
      // ✅ 頁碼
      const pageSize = doc.internal.pageSize;
      const pageHeight = pageSize.height || pageSize.getHeight();
      const pageWidth = pageSize.width || pageSize.getWidth();
      doc.setFontSize(8);
      doc.text(`第 ${doc.internal.pages.length - 1} 頁`, pageWidth - 50, pageHeight - 20);
    },
    margin: { top: 70 },
    theme: "grid",
    showHead: "everyPage", // ✅ 表頭固定
  });
  await addChartsToPdf(doc, filteredOrders);
  doc.save("ProductOrders.pdf");
}


// -----------------------------
// ⭐ 圖表分析：Bar / Pie / Line
// -----------------------------
async function addChartsToPdf(doc: any, filteredOrders: any[]) {
  // 1️⃣ Bar：各產品訂單筆數
  const productLabels = filteredOrders.map(o => o.productName);
  const productCounts = filteredOrders.map(o => o.orders.length);


  const barImg = await createChartBase64(
    "bar",
    productLabels,
    productCounts,
    "各產品訂單筆數"
  );
  doc.addImage(barImg, "PNG", 40, 90, 500, 250);
  doc.addPage();


  // 2️⃣ Pie：各分類總金額占比
  const categoryMap = new Map<string, number>();
  filteredOrders.forEach(item => {
    let total = 0;
    item.orders.forEach((o: any) => {
      total += o.quantity * o.unitPrice * (1 - o.discount);
    });
    categoryMap.set(item.category, (categoryMap.get(item.category) || 0) + total);
  });


  const pieLabels = [...categoryMap.keys()];
  const pieValues = [...categoryMap.values()];


  const pieImg = await createChartBase64(
    "pie",
    pieLabels,
    pieValues,
    "分類金額占比"
  );
  doc.addImage(pieImg, "PNG", 40, 90, 500, 250);
  doc.addPage();


  // 3️⃣ Line：每日訂單金額趨勢
  const dateMap = new Map<string, number>();
  filteredOrders.forEach(item => {
    item.orders.forEach((o: any) => {
      const date = o.orderDate;
      const subtotal = o.quantity * o.unitPrice * (1 - o.discount);
      dateMap.set(date, (dateMap.get(date) || 0) + subtotal);
    });
  });


  const lineLabels = [...dateMap.keys()];
  const lineValues = [...dateMap.values()];


  const lineImg = await createChartBase64(
    "line",
    lineLabels,
    lineValues,
    "每日訂單金額趨勢"
  );
  doc.addImage(lineImg, "PNG", 40, 90, 500, 250);
}
// ------------------------
// 匯出全部（給主畫面呼叫）
// -----------------------------
export function exportAll(filteredOrders: any[], formatDate: any, showSnackbar: any) {
  exportExcel(filteredOrders, formatDate);
  showSnackbar("Excel 匯出完成", "success");
}



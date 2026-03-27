// src/components/ChartAnalysis.tsx
import { Chart, registerables } from "chart.js";
import { useEffect, useRef } from "react";


Chart.register(...registerables);


export default function ChartAnalysis({ filteredOrders }: any) {
  const barRef = useRef<HTMLCanvasElement>(null);
  const pieRef = useRef<HTMLCanvasElement>(null);
  const lineRef = useRef<HTMLCanvasElement>(null);


  useEffect(() => {
    if (!filteredOrders) return;


    // -----------------------------
    // 1️⃣ Bar：各產品訂單筆數
    // -----------------------------
    const productLabels = filteredOrders.map((o: any) => o.productName);
    const productCounts = filteredOrders.map((o: any) => o.orders.length);


    new Chart(barRef.current!, {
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
    });


    // -----------------------------
    // 2️⃣ Pie：分類金額占比
    // -----------------------------
    const categoryMap = new Map<string, number>();
    filteredOrders.forEach((item: any) => {
      let total = 0;
      item.orders.forEach((o: any) => {
        total += o.quantity * o.unitPrice * (1 - o.discount);
      });
      categoryMap.set(item.category, (categoryMap.get(item.category) || 0) + total);
    });


    new Chart(pieRef.current!, {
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
    });


    // -----------------------------
    // 3️⃣ Line：每日訂單金額趨勢
    // -----------------------------
    const dateMap = new Map<string, number>();
    filteredOrders.forEach((item: any) => {
      item.orders.forEach((o: any) => {
        const subtotal = o.quantity * o.unitPrice * (1 - o.discount);
        dateMap.set(o.orderDate, (dateMap.get(o.orderDate) || 0) + subtotal);
      });
    });


    new Chart(lineRef.current!, {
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
    });
  }, [filteredOrders]);


  return (
    <div style={{ padding: "20px" }}>
      <h2>📊 圖表分析</h2>


      <h3>各產品訂單筆數</h3>
      <canvas ref={barRef} height={120} />


      <h3>分類金額占比</h3>
      <canvas ref={pieRef} height={120} />


      <h3>每日訂單金額趨勢</h3>
      <canvas ref={lineRef} height={120} />
    </div>
  );
}



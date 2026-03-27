// src/utils/chartUtils.ts
import { Chart, registerables } from "chart.js";
Chart.register(...registerables);


export async function createChartBase64(type: any, labels: any[], data: any[], title: string) {
  return new Promise<string>((resolve) => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d")!;


    new Chart(ctx, {
      type,
      data: {
        labels,
        datasets: [
          {
            label: title,
            data,
            backgroundColor: [
              "#4CAF50",
              "#2196F3",
              "#FFC107",
              "#FF5722",
              "#9C27B0",
            ],
          },
        ],
      },
      options: {
        responsive: false,
        animation: false,
      },
    });


    resolve(canvas.toDataURL("image/png"));
  });
}

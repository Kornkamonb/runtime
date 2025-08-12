import { useMemo } from "react";
import Plot from "react-plotly.js";
import type { Layout } from "plotly.js";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

interface ChartData {
  id: string;
  mc: string;
  formatted_4hr_block: string;
  sum_run_time: number;
  sum_exp: string;
}

interface SummaryChartProps {
  data: ChartData[];
  title?: string;
}

const SummaryChart = ({
  data,
  title = "Run Time & Exposure",
}: SummaryChartProps) => {
  const { plotData, layout } = useMemo(() => {
    if (!data?.length) return { plotData: [], layout: {} };

    const categories = data.map((item) =>
      dayjs
        .utc(item.formatted_4hr_block)
        .tz("Asia/Bangkok")
        .format("YYYY-MM-DD HH:mm")
    );

    const runTime = data.map((item) => Number(item.sum_run_time));
    const exp = data.map((item) => Number(item.sum_exp));

    // Bar chart - Exposure
    const traceExp = {
      x: categories,
      y: exp,
      type: "bar" as const,
      name: "Exposure",
      marker: { color: "#FD6868" },
    };

    // Line chart - Run Time
    const traceRunTime = {
      x: categories,
      y: runTime,
      type: "scatter" as const,
      mode: "lines+markers+text",
      name: "Run Time (min)",
      marker: {
        color: "#4F46E5",
        size: 8,
        line: { color: "#FFFFFF", width: 2 },
      },
      line: { color: "#4F46E5", width: 3, shape: "spline" },
      text: runTime.map(String),
      textposition: "top center",
      textfont: {
        size: 12,
        color: "#374151",
        family: "Inter, sans-serif",
      },
      // yaxis: "y2", // ใช้แกน Y ฝั่งขวา
    };

    const plotData = [traceExp, traceRunTime];

    const layout: Partial<Layout> = {
      title: {
        text: title,
        font: {
          family: "Inter, sans-serif",
          size: 24,
          color: "#111827",
        },
        x: 0.5,
        y: 1,
      },
      barmode: "group",
      xaxis: {
        title: { text: "Time Block" },
        tickangle: -30,
      },
      yaxis: {
        title: { text: "Exposure" },
        rangemode: "tozero",
      },
      // yaxis2: {
      //   title: { text: "Run Time (min)" },
      //   overlaying: "y",
      //   side: "right",
      //   rangemode: "tozero",
      // },
      margin: { l: 60, r: 60, t: 80, b: 80 },
      plot_bgcolor: "rgba(0,0,0,0)",
      paper_bgcolor: "rgba(0,0,0,0)",
      legend: { orientation: "h", x: 0.5, y: 1.12, xanchor: "center" },
      hovermode: "x unified",
    };

    return { plotData, layout };
  }, [data, title]);

  const config = {
    responsive: true,
    displayModeBar: false,
  };

  if (!data?.length) {
    return (
      <div className="rounded-lg border border-gray-200 p-4">
        <div className="w-full min-h-[300px] flex items-center justify-center text-gray-400 text-sm">
          No data available
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border-gray-200 bg-white shadow-sm">
      <div className="p-6">
        <Plot
          data={plotData as any}
          layout={layout}
          config={config}
          useResizeHandler
          style={{ height: "500px", width: "100%" }}
        />
      </div>
    </div>
  );
};

export default SummaryChart;

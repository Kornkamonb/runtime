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
        // .tz("Asia/Bangkok")
        .format("YYYY-MM-DD HH:mm")
    );

    const runTime = data.map((item) => Number(item.sum_run_time));
    const exp = data.map((item) => Number(item.sum_exp));

    // Bar chart - Exposure with gradient effect
    const traceExp = {
      x: categories,
      y: exp,
      type: "bar" as const,
      name: "Output Exposure (sht)",
      marker: {
        color: exp.map(() => "#FF6B6B"),
        line: {
          color: "#FF5252",
          width: 1.5,
        },
        opacity: 0.85,
      },
      text: exp.map((val) => `${val} sht`), // เพิ่มหน่วยเหมือน m ในตัวอย่าง
      textposition: "outside", // ให้ตัวเลขอยู่นอกแท่ง
      textfont: {
        size: 11,
        color: "#1F2937",
        family: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
        weight: "600",
      },
      hovertemplate:
        "<b>%{fullData.name}</b><br>" +
        "Time: %{x}<br>" +
        "Value: %{y} sht<br>" +
        "<extra></extra>",
    };

    // Line chart - Run Time with enhanced styling
    const traceRunTime = {
      x: categories,
      y: runTime,
      type: "scatter" as const,
      mode: "lines+markers+text",
      name: "Run Time (min)",
      marker: {
        color: "#667EEA",
        size: 10,
        line: {
          color: "#FFFFFF",
          width: 3,
        },
        symbol: "circle",
      },
      line: {
        color: "#667EEA",
        width: 4,
        shape: "spline",
        smoothing: 1.3,
      },
      text: runTime.map((val) => `${val} m`),
      textposition: "top center",
      textfont: {
        size: 11,
        color: "#1F2937",
        family: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
        weight: "600",
      },
      hovertemplate:
        "<b>%{fullData.name}</b><br>" +
        "Time: %{x}<br>" +
        "Duration: %{y} minutes<br>" +
        "<extra></extra>",
    };

    const plotData = [traceExp, traceRunTime];

    const layout: Partial<Layout> = {
      title: {
        text: `<b>${title}</b>`,
        font: {
          family: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
          size: 26,
          color: "#111827",
          weight: 700,
        },
        x: 0.5,
        y: 0.95,
      },
      barmode: "group",
      bargap: 0.6,
      bargroupgap: 0.4,
      xaxis: {
        title: {
          text: "<b>Time Block</b>",
          standoff: 25,
          font: {
            size: 14,
            color: "#374151",
            family: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            weight: 600,
          },
        },
        tickangle: -30,
        type: "category",
        tickmode: "linear",
        dtick: 1,
        showline: true,
        linewidth: 2,
        linecolor: "#E5E7EB",
        zeroline: false,
        ticks: "outside",
        ticklen: 8,
        tickwidth: 1.5,
        tickcolor: "#D1D5DB",
        tickfont: {
          size: 11,
          color: "#6B7280",
          family: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
          weight: 500,
        },
        showgrid: true,
        gridwidth: 1,
        gridcolor: "#F3F4F6",
      },
      yaxis: {
        title: {
          text: "<b>Output Exposure (sht)</b>",
          standoff: 25,
          font: {
            size: 14,
            color: "#374151",
            family: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            weight: 600,
          },
        },
        rangemode: "tozero",
        showline: true,
        ticks: "outside",
        ticklen: 8,
        tickwidth: 1.5,
        tickcolor: "#D1D5DB",
        linewidth: 2,
        linecolor: "#E5E7EB",
        zeroline: false,
        showgrid: true,
        gridwidth: 1,
        gridcolor: "#F9FAFB",
        tickfont: {
          size: 11,
          color: "#6B7280",
          family: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
          weight: 500,
        },
      },
      margin: { l: 100, r: 100, t: 120, b: 100 },
      plot_bgcolor: "#FEFEFE",
      paper_bgcolor: "#FFFFFF",
      legend: {
        orientation: "h",
        x: 0.5,
        y: 1.15,
        xanchor: "center",
        bgcolor: "rgba(255, 255, 255, 0.9)",
        bordercolor: "#E5E7EB",
        borderwidth: 1,
        font: {
          size: 13,
          color: "#374151",
          family: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
          weight: 600,
        },
      },
      hovermode: "x unified",
      hoverlabel: {
        bgcolor: "#FFFFFF",
        bordercolor: "#E5E7EB",
        font: {
          size: 12,
          color: "#111827",
          family: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
        },
      },
    };

    return { plotData, layout };
  }, [data, title]);

  const config = {
    responsive: true,
    displayModeBar: false,
  };

  if (!data?.length) {
    return (
      <div className="rounded-2xl border border-gray-200 p-8 bg-gradient-to-br from-gray-50 to-white shadow-sm">
        <div className="w-full min-h-[300px] flex flex-col items-center justify-center text-gray-500">
          <div className="w-16 h-16 mb-4 rounded-full bg-gray-100 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          </div>
          <p className="text-base font-medium text-gray-600 mb-1">
            No data available
          </p>
          <p className="text-sm text-gray-400">
            Please check your data source and try again
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
      <div className="bg-gradient-to-r from-blue-50 to-red-50 p-1">
        <div className="bg-white rounded-xl">
          <Plot
            data={plotData as any}
            layout={layout}
            config={config}
            useResizeHandler
            style={{ height: "500px", width: "100%" }}
          />
        </div>
      </div>
    </div>
  );
};

export default SummaryChart;

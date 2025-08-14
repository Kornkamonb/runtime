import { useMemo } from "react";
import Plot from "react-plotly.js";
import type { Layout } from "plotly.js";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

interface ChartData {
  date_group: string;
  mc: string;
  sum_run_time: number;
  sum_exp: number;
  sum_retry_exp: number;
  sum_output_sht: number;
  perc_retry_pie: number;
}

interface SummaryChartProps {
  data: ChartData[];
  title?: string;
}

// Modern color palette - soft, professional colors
const COLORS = [
  "#6366F1", // Indigo
  "#8B5CF6", // Purple
  "#EC4899", // Pink
  "#F59E0B", // Amber
  "#10B981", // Emerald
  "#06B6D4", // Cyan
  "#F97316", // Orange
  "#84CC16", // Lime
  "#EF4444", // Red
  "#6B7280", // Gray
];

const PieChart = ({
  data,
  title = "% Retry by machine",
}: SummaryChartProps) => {
  const { plotData, layout } = useMemo(() => {
    if (!data?.length) return { plotData: [], layout: {} };

    const labels = data.map((item) => item.mc);
    const values = data.map((item) => Number(item.perc_retry_pie));

    // Filter out zero values for cleaner visualization
    const filteredData = labels
      .map((label, index) => ({
        label,
        value: values[index],
      }))
      .filter((item) => item.value > 0);

    const tracePie = {
      type: "pie" as const,
      labels: filteredData.map((item) => item.label),
      values: filteredData.map((item) => item.value),
      // text: filteredData.map((item) => `%Retry: ${item.value.toFixed(0)}%`),
      textinfo: "label+text",
      textposition: "auto",
      textfont: {
        size: 13,
        color: "#FFFFFF",
        family: "Inter, system-ui, sans-serif",
      },
      hovertemplate: "<b>%{label}</b><br>" + "Retry Rate: %{value:.1f}%<br>",
      marker: {
        colors: COLORS.slice(0, filteredData.length),
        line: {
          color: "#FFFFFF",
          width: 3,
        },
      },
      hole: 0.3, // Donut style for modern look
      pull: filteredData.map(() => 0.02), // Slight separation for visual appeal
    };

    const layout: Partial<Layout> = {
      title: {
        text: `<b style="color:#111827">${title}</b><br><span style="font-size:14px;color:#6B7280;font-weight:500">${dayjs
          .utc(data[0].date_group)
          .tz("Asia/Bangkok")
          .format("MMM DD, YYYY")}</span>`,
        font: {
          family: "Inter, system-ui, sans-serif",
          size: 22,
        },
        x: 0.01,
        y: 0.9,
      },
      showlegend: true,
      legend: {
        orientation: "v",
        x: 0.9,
        y: 0.5,
        font: {
          size: 13,
          color: "#374151",
          family: "Inter, system-ui, sans-serif",
        },
        bgcolor: "rgba(255, 255, 255, 0)",
        borderwidth: 0,
      },
      margin: { l: 60, r: 90, t: 10, b: 10 },
      plot_bgcolor: "rgba(0,0,0,0)",
      paper_bgcolor: "rgba(0,0,0,0)",
      font: {
        family: "Inter, system-ui, sans-serif",
      },
      annotations: [
        {
          text: `<b style="color:#111827;font-size:16px">Total</b><br><span style="color:#6B7280;font-size:14px">${filteredData.length} MC</span>`,
          x: 0.5,
          y: 0.5,
          font: {
            size: 14,
            family: "Inter, system-ui, sans-serif",
          },
          showarrow: false,
          xref: "paper",
          yref: "paper",
        },
      ],
    };

    return { plotData: [tracePie], layout };
  }, [data, title]);

  const config = {
    responsive: true,
    displayModeBar: false,
    doubleClick: false,
    scrollZoom: false,
  };

  if (!data?.length) {
    return (
      <div className="rounded-2xl border border-gray-100 p-8 bg-gradient-to-br from-gray-50 to-white shadow-sm">
        <div className="flex flex-col items-center justify-center h-64 text-gray-500">
          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-2">
            <svg
              className="w-8 h-8 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          </div>
          <p className="text-lg font-medium mb-1">No data available</p>
          <p className="text-sm text-gray-400">
            Chart will appear when data is loaded
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-gray-100 p-6 bg-gradient-to-br from-white to-gray-50/30 shadow-sm hover:shadow-md transition-shadow duration-200">
      <Plot
        data={plotData as any}
        layout={layout}
        config={config}
        useResizeHandler
        style={{ height: "400px", width: "100%" }}
      />
    </div>
  );
};

export default PieChart;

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
  ref_4hr: number;
  ref_8hr: number;
  ref_12hr: number;
  ref_16hr: number;
  ref_20hr: number;
  ref_24hr: number;
}

interface SummaryChartProps {
  data: ChartData[];
  title?: string;
}

const SummaryChart = ({
  data,
  title = "Run Time & Exposure Analytics",
}: SummaryChartProps) => {
  const { plotData, layout } = useMemo(() => {
    if (!data?.length) return { plotData: [], layout: {} };

    const categories = data.map((item) => item.mc);
    const runTime = data.map((item) => Number(item.sum_run_time));
    const exp = data.map((item) => Number(item.sum_exp));

    const refTraces = [
      { key: "ref_4hr", name: "🟠 4hr ref.", color: "#FD9C1C", emoji: "🟢" },
      { key: "ref_8hr", name: "🟡 8hr ref.", color: "#FCE00E", emoji: "🔵" },
      {
        key: "ref_12hr",
        name: "🟢12hr ref.",
        color: "#04F710",
        emoji: "🟠",
      },
      {
        key: "ref_16hr",
        name: "🔵 16hr ref.",
        color: "#1C60FD",
        emoji: "🔴",
      },
      {
        key: "ref_20hr",
        name: "🟣 20hr ref.",
        color: "#D352F7",
        emoji: "🟣",
      },
      {
        key: "ref_24hr",
        name: "⚫ 24hr ref.",
        color: "#374151",
        emoji: "⚫",
      },
    ].map((ref) => ({
      x: categories,
      y: data.map((item) => Number(item[ref.key as keyof ChartData])),
      type: "scatter" as const,
      mode: "lines",
      name: ref.name,
      line: {
        color: ref.color,
        width: 2,
        dash: "dash",
        shape: "spline",
        smoothing: 0.8,
      },
    }));

    // Enhanced Bar chart - Output Exposure

    // Enhanced Line chart - Run Time with smooth curves
    const traceRunTime = {
      x: categories,
      y: runTime,
      type: "scatter" as const,
      mode: "lines+markers+text",
      name: "⏱️ Run Time (min)",
      marker: {
        color: "#4F46E5",
        size: 8,
        line: {
          color: "#FFFFFF",
          width: 2,
        },
        symbol: "diamond",
        gradient: {
          type: "radial",
          color: ["#4F46E5", "#7C3AED"],
        },
      },
      line: {
        color: "#FC1919",
        width: 2.5,
        shape: "spline",
        smoothing: 1.3,
        dash: "solid",
      },
      text: runTime.map((val) => `<b>${val}m</b>`),
      textposition: "top center",
      textfont: {
        size: 11,
        color: "#1E293B",
        family:
          "SF Pro Display, Inter, -apple-system, BlinkMacSystemFont, sans-serif",
        weight: "bold",
      },
      hovertemplate:
        "<b>⏱️ %{fullData.name}</b><br>" +
        "Machine: <b>%{x}</b><br>" +
        "Duration: <b>%{y}</b> minutes<br>" +
        "<extra></extra>",
    };
    const traceExp = {
      x: categories,
      y: exp,
      type: "bar" as const,
      name: "📊 Output Exposure (sht)",
      marker: {
        color: "#5FF7FF",
        line: {
          color: "rgba(255,255,255,0.8)",
          width: 2,
        },
        opacity: 0.8,
      },
      text: exp.map((val) => `<b>${val} sht`),
      textposition: "outside",
      textfont: {
        size: 13,
        color: "#1E293B",
        family:
          "SF Pro Display, Inter, -apple-system, BlinkMacSystemFont, sans-serif",
        weight: "bold",
      },
      hovertemplate:
        "<b>🏭 %{fullData.name}</b><br>" +
        "Machine: <b>%{x}</b><br>" +
        +"<extra></extra>",
    };
    // Enhanced Reference lines with better styling

    const plotData = [traceExp, traceRunTime, ...refTraces];

    // Enhanced layout with modern styling
    const layout: Partial<Layout> = {
      title: {
        text: `<b style="font-size:24px;">${title}</b><br><span style="font-size:14px;color:#6B7280;font-weight:500;">📅 ${dayjs
          .utc(data[0].date_group)
          .tz("Asia/Bangkok")
          .format("DD MMM YYYY")}</span>`,
        font: {
          family:
            "SF Pro Display, Inter, -apple-system, BlinkMacSystemFont, sans-serif",
          size: 20,
          color: "#111827",
        },
        x: 0.5,
        y: 0.95,
      },

      barmode: "group",
      bargap: 0.2,
      bargroupgap: 0.1,
      xaxis: {
        title: {
          text: "<b>🏭 Machine Number</b>",
          standoff: 20,
          font: {
            size: 14,
            color: "#374151",
            family:
              "SF Pro Display, Inter, -apple-system, BlinkMacSystemFont, sans-serif",
          },
        },

        tickangle: -45,
        type: "category",
        showgrid: true,
        gridcolor: "rgba(156, 163, 175, 0.2)",
        gridwidth: 1,
        tickfont: {
          size: 12,
          color: "#4B5563",
          family:
            "SF Pro Display, Inter, -apple-system, BlinkMacSystemFont, sans-serif",
          weight: 500,
        },
        linecolor: "#E5E7EB",
        linewidth: 2,
      },
      yaxis: {
        title: {
          text: "<b>📊 Output Exposure (sheets)</b>",
          standoff: 15,
          font: {
            size: 14,
            color: "#374151",
            family:
              "SF Pro Display, Inter, -apple-system, BlinkMacSystemFont, sans-serif",
          },
        },
        range: [0, 2000],
        rangemode: "tozero",
        showgrid: true,
        gridcolor: "rgba(156, 163, 175, 0.1)",
        gridwidth: 1,
        tickfont: {
          size: 11,
          color: "#6B7280",
          family:
            "SF Pro Display, Inter, -apple-system, BlinkMacSystemFont, sans-serif",
        },
        linecolor: "#E5E7EB",
        linewidth: 2,
      },
      margin: { l: 90, r: 120, t: 50, b: 100 },
      plot_bgcolor: "rgba(249, 250, 251, 0.5)",
      paper_bgcolor: "#FFFFFF",
      legend: {
        orientation: "v",
        x: 1.02,
        y: 0.5,
        xanchor: "left",
        yanchor: "middle",
        bordercolor: "#E5E7EB",
        borderwidth: 1,
        bgcolor: "rgba(255, 255, 255, 0.95)",
        font: {
          size: 11,
          color: "#374151",
          family:
            "SF Pro Display, Inter, -apple-system, BlinkMacSystemFont, sans-serif",
          weight: 500,
        },
      },
      hovermode: "x unified",
      hoverlabel: {
        bgcolor: "rgba(17, 24, 39, 0.95)",
        bordercolor: "#374151",
        font: {
          color: "#FFFFFF",
          size: 12,
          family:
            "SF Pro Display, Inter, -apple-system, BlinkMacSystemFont, sans-serif",
        },
      },
      transition: {
        duration: 500,
        easing: "cubic-in-out",
      },
    };

    return { plotData, layout };
  }, [data, title]);

  // const config = {
  //   responsive: true,
  //   displayModeBar: false,
  //   toImageButtonOptions: {
  //     format: "png",
  //     filename: "production_analytics",
  //     height: 350,
  //     width: 1200,
  //     scale: 2,
  //   },
  // };

  if (!data?.length) {
    return (
      <div className="flex items-center justify-center h-64 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border border-gray-200">
        <div className="text-center">
          <div className="text-4xl mb-2">📊</div>
          <p className="text-gray-500 font-medium">No data available</p>
          <p className="text-sm text-gray-400 mt-2">
            Please check your data source
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-white via-gray-50/30 to-blue-50/20 rounded-2xl border border-gray-200/60 p-2 shadow-xl shadow-gray-200/40 backdrop-blur-sm">
      <Plot
        data={plotData as any}
        layout={layout}
        useResizeHandler
        style={{
          height: "350px",
          width: "100%",
        }}
      />
    </div>
  );
};

export default SummaryChart;

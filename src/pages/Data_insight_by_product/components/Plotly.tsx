import { useMemo } from "react";
import Plot from "react-plotly.js";
import type { Layout } from "plotly.js";

interface ChartData {
  id: string;
  date_group: string;
  mc: string;
  run_time_min: number;
  product_name: string;
  exp_sht: number;
  retry_exp_sht: number;
  perc_retry: string;
  sht_per_min: string;
}

interface SummaryChartProps {
  data: ChartData[];
  title?: string;
}

const SummaryChart = ({
  data,
  title = "Production Output & Speed Analysis",
}: SummaryChartProps) => {
  const { plotData, layout } = useMemo(() => {
    if (!data?.length) return { plotData: [], layout: {} };

    const categories = data.map((item) => item.mc);
    const expSht = data.map((item) => item.exp_sht);
    const shtPerMin = data.map((item) => Number(item.sht_per_min));

    const traceExp = {
      x: categories,
      y: expSht,
      type: "bar" as const,
      name: "Output Exposure (sheets)",
      marker: {
        color: "rgba(99, 120, 241, 0.8)",
        line: {
          color: "rgba(99, 80, 241, 1)",
          width: 2,
        },
        opacity: 0.9,
      },

      text: expSht.map((val) => `${val.toLocaleString()}`),
      textposition: "outside",
      textfont: {
        size: 12,
        color: "#1f2937",
        family: "system-ui, -apple-system, sans-serif",
        weight: "600",
      },
      hovertemplate:
        "<b>%{fullData.name}</b><br>" +
        "Machine: %{x}<br>" +
        "Output: %{y:,} sheets" +
        "<extra></extra>",
    };

    const traceShtPerMin = {
      x: categories,
      y: shtPerMin,
      type: "scatter" as const,
      mode: "lines+markers+text",
      name: "Production Speed",
      yaxis: "y2",
      line: {
        color: "rgba(255, 208, 0, 0.8)",
        width: 3,
        shape: "spline",
        smoothing: 1.3,
      },
      marker: {
        color: "rgba(255, 208, 0, 0.8)",
        size: 10,
        line: {
          color: "white",
          width: 2,
        },
      },
      text: shtPerMin.map((val) => `${val}`),
      textposition: "top center",
      textfont: {
        size: 12,
        color: "#1f2937",
        family: "system-ui, -apple-system, sans-serif",
        weight: "600",
      },
      hovertemplate:
        "<b>%{fullData.name}</b><br>" +
        "Machine: %{x}<br>" +
        "Speed: %{y} sheets/min" +
        "<extra></extra>",
    };

    const plotData = [traceExp, traceShtPerMin];

    const layout: Partial<Layout> = {
      title: {
        text: `<b>${title}</b>`,
        x: 0.5,
        font: {
          size: 28,
          color: "#111827",
          family: "system-ui, -apple-system, sans-serif",
        },
      },
      xaxis: {
        title: {
          text: "<b>Machine Code</b>",
          standoff: 20,
          font: {
            size: 16,
            color: "#374151",
            family: "system-ui, -apple-system, sans-serif",
          },
        },

        type: "category",
        tickfont: {
          size: 14,
          color: "#4b5563",
          family: "system-ui, -apple-system, sans-serif",
        },
        showgrid: true,
        gridcolor: "rgba(229, 231, 235, 0.5)",
        gridwidth: 1,
      },
      yaxis: {
        title: {
          text: "<b>Output Exposure (sheets)</b>",
          font: {
            size: 16,
            color: "#374151",
            family: "system-ui, -apple-system, sans-serif",
          },
        },
        range: [0, 2000],
        tickfont: {
          size: 14,
          color: "#4b5563",
          family: "system-ui, -apple-system, sans-serif",
        },
        showgrid: true,
        gridcolor: "rgba(229, 231, 235, 0.3)",
        gridwidth: 1,
        zeroline: false,
      },
      yaxis2: {
        title: {
          text: "<b>Frequency (sheets/min)</b>",
          font: {
            size: 16,
            color: "#374151",
            family: "system-ui, -apple-system, sans-serif",
          },
        },
        overlaying: "y",
        side: "right",
        tickfont: {
          size: 14,
          color: "#4b5563",
          family: "system-ui, -apple-system, sans-serif",
        },
        showgrid: false,
        zeroline: false,
      },
      barmode: "group",
      margin: {
        l: 80,
        r: 100,
        t: 100,
        b: 80,
      },
      hovermode: "x unified",
      plot_bgcolor: "rgba(249, 250, 251, 0.4)",
      paper_bgcolor: "white",
      font: {
        family: "system-ui, -apple-system, sans-serif",
        color: "#111827",
      },
      legend: {
        orientation: "h",
        x: 0.85,
        xanchor: "center",
        y: 1.15,
        bgcolor: "rgba(255, 255, 255, 0.9)",
        bordercolor: "rgba(229, 231, 235, 0.8)",
        borderwidth: 1,
        font: {
          size: 14,
          family: "system-ui, -apple-system, sans-serif",
          color: "#374151",
        },
      },
      showlegend: true,
    };

    return { plotData, layout };
  }, [data, title]);

  const config = {
    responsive: true,
    displayModeBar: false,
    doubleClick: "reset",
    scrollZoom: false,
  };

  if (!data?.length) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-gray-300 p-12 bg-gradient-to-br from-gray-50 to-gray-100 text-gray-500 flex flex-col items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 text-gray-400">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            No Data Available
          </h3>
          <p className="text-sm text-gray-500">
            Please provide data to display the chart
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-gray-200 bg-white shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
      <div className="p-6">
        <Plot
          data={plotData as any}
          layout={layout}
          useResizeHandler
          style={{ width: "100%", height: "550px" }}
        />
      </div>
    </div>
  );
};

export default SummaryChart;

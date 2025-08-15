import SummaryChart from "../components/Plotly";
import { Use_feature } from "../hooks/use_feature";
import PieChart from "../components/PieChart";
import Table_MUIX from "../components/Table_MUI";
import { GridColDef } from "@mui/x-data-grid";
import dayjs from "dayjs";

const Data_insight_yesterday = () => {
  const { chartData, loadingTable } = Use_feature();

  const columns: GridColDef[] = [
    {
      field: "date_group",
      headerName: "Date Group",
      minWidth: 180,
      headerAlign: "center",
      align: "center",
      renderCell: (params: any) => {
        return (
          <div className="text-sm md:text-base overflow-hidden text-ellipsis">
            {dayjs(params.value).format("YYYY-MM-DD")}
          </div>
        );
      },
    },
    {
      field: "mc",
      headerName: "Machine",
      width: 130,
      minWidth: 180,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "sum_run_time",
      headerName: "Run Time (min)",
      type: "number",
      minWidth: 180,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "sum_exp",
      headerName: "Exposure (sht)",
      type: "number",
      minWidth: 180,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "sum_retry_exp",
      headerName: "Retry Exposure",
      type: "number",
      minWidth: 180,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "perc_retry_pie",
      headerName: "%Retry",
      type: "number",
      minWidth: 160,
      headerAlign: "center",
      align: "center",
    },
  ];

  return (
    <div>
      <div className="p-2">
        <div className="grid grid-cols-1 mb-4 gap-4">
          <div className="col-span-1">
            <SummaryChart data={chartData} />
          </div>
        </div>
        <div className="grid grid-cols-7 mb-2 gap-4">
          <div className="col-span-3">
            <PieChart data={chartData} />
          </div>
          <div className="col-span-4">
            <Table_MUIX
              datas={chartData}
              columns={columns}
              not_show_Count={false}
              loading={loadingTable}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default Data_insight_yesterday;

import { Use_feature } from "../hooks/use_feature";

import Table_MUIX from "../components/Table_MUI";
import { GridColDef } from "@mui/x-data-grid";
import ChartDialog from "../components/ChartDialog";
import dayjs from "dayjs";

const Data_insight_by_product = () => {
  const {
    loadingTable,

    tableData,

    handleClickProductName,

    dialogData,

    openDialog,
    setOpenDialog,
  } = Use_feature();

  const columns: GridColDef[] = [
    {
      field: "date_group",
      headerName: "Date",
      width: 120,
      renderCell: (params: any) =>
        dayjs(params.row.date_group).format("DD/MM/YYYY"),
    },
    {
      field: "mc",
      headerName: "Machine",
      width: 120,
    },
    {
      field: "run_time_min",
      headerName: "Run Time (min)",
      type: "number",
      width: 140,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "product_name",
      headerName: "Product Name",

      width: 180,
      renderCell: (params) => (
        <span
          onClick={() =>
            handleClickProductName(
              params.row.product_name,
              params.row.date_group
            )
          }
          style={{
            textDecoration: "underline",
            color: "#2A35FF",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          {params.row.product_name}
        </span>
      ),
    },
    {
      field: "exp_sht",
      headerName: "Output Exposure (sht)",
      type: "number",
      width: 180,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "retry_exp_sht",
      headerName: "Retry Exposure (sht)",
      type: "number",
      width: 180,
      align: "center",
      headerAlign: "center",
    },
    {
      field: "perc_retry",
      headerName: "Retry Rate (%)",
      width: 140,
      align: "center",
      headerAlign: "center",
      renderCell: (params) => `${Number(params.row.perc_retry).toFixed(2)}%`,
    },
    {
      field: "sht_per_min",
      headerName: "Sht per Min",
      width: 140,
      align: "center",
      headerAlign: "center",
      renderCell: (params) => Number(params.row.sht_per_min).toFixed(2),
    },
  ];

  return (
    <div className="p-4">
      <div className="w-full">
        <Table_MUIX
          datas={tableData}
          columns={columns}
          not_show_Count={false}
          loading={loadingTable}
          height={800}
        />

        <ChartDialog
          open={openDialog}
          data={dialogData}
          onClose={() => setOpenDialog(false)}
          title={`Data insight for ${dialogData?.[0]?.product_name ?? ""}`}
        />
      </div>
    </div>
  );
};

export default Data_insight_by_product;

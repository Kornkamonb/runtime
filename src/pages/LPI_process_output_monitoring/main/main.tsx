import { Use_feature } from "../hooks/use_feature";
import Daisyui_autocomplete from "../components/Autocomplete";
import Table_MUIX from "../components/Table_MUI";
import { GridColDef } from "@mui/x-data-grid";
import ChartDialog from "../components/ChartDialog";

import PosmItemDialog from "../components/dialog";

const LPI_process_output_monitoring = () => {
  const {
    selectMachine,
    setSelectMachine,

    uniqueMachine,

    loadingTable,

    tableData,
    openDialog,

    selectedItemCode,

    handleCloseDialog,
    fetchDataDialog,

    dataDialog,
    chartData,

    handleMcClick,
    openChartDialog,

    handleCloseChartDialog,

    selectedMc,
  } = Use_feature();

  const columns: GridColDef[] = [
    {
      field: "activity_4hr_block",
      headerName: "Time Block",
      minWidth: 140,
      flex: 1,
      headerAlign: "center",
      align: "center",
    },

    {
      field: "mc",
      headerName: "Machine",
      minWidth: 100,
      flex: 1,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "pos_no",
      headerName: "POS No.",
      minWidth: 110,
      flex: 1,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "product_name",
      headerName: "Product",
      minWidth: 130,
      flex: 2,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "sht_exp",
      headerName: "SHT EXP",
      minWidth: 100,
      flex: 1,
      type: "number",
      headerAlign: "center",
      align: "center",
    },
    {
      field: "sht_none_exp",
      headerName: "SHT NONE EXP",
      minWidth: 130,
      flex: 1,
      type: "number",
      headerAlign: "center",
      align: "center",
    },
    {
      field: "total_exp_shet_4hr",
      headerName: "Total EXP (4hr)",
      minWidth: 130,
      flex: 1,
      type: "number",
      headerAlign: "center",
      align: "center",
      renderCell: (params) => (
        <span
          style={{
            fontWeight: "bold",
            width: "100%",
            textAlign: "center",
            display: "block",
          }}
        >
          {params.value}
        </span>
      ),
    },
    {
      field: "auto_output",
      headerName: "Auto Output",
      minWidth: 100,
      flex: 1,
      headerAlign: "center",
      align: "center",
      renderCell: (params: any) => {
        const is_pass = params.value;
        return (
          <div
            className={`w-full m-1 h-6 rounded-full flex items-center justify-center  ${
              is_pass === "KEEP"
                ? "bg-lime-400 text-success-content text-center   "
                : is_pass === "NOT KEEP"
                ? "bg-error text-center  text-white"
                : ""
            }`}
          >
            {params.value}
          </div>
        );
      },
    },
    {
      field: "total_cycle_time",
      headerName: "C/T (min per lot)",
      minWidth: 150,
      flex: 1,
      type: "number",
      headerAlign: "center",
      align: "center",
      renderCell: (params) => (
        <span
          style={{
            fontWeight: "bold",
            width: "100%",
            textAlign: "center",
            display: "block",
          }}
        >
          {params.value}
        </span>
      ),
    },
    {
      field: "total_exposure_time",
      headerName: "EXP Time (min)",
      minWidth: 120,
      flex: 1,
      type: "number",
      headerAlign: "center",
      align: "center",
    },
    {
      field: "run_time_4hr",
      headerName: "Run Time (4hr)",
      minWidth: 120,
      flex: 1,
      type: "number",
      headerAlign: "center",
      align: "center",
      renderCell: (params) => (
        <span
          style={{
            fontWeight: "bold",
            width: "100%",
            textAlign: "center",
            display: "block",
          }}
        >
          {params.value}
        </span>
      ),
    },
    {
      field: "percent_run_4hr",
      headerName: "Run% (4hr)",
      minWidth: 100,
      flex: 1,
      type: "number",
      headerAlign: "center",
      align: "center",
      renderCell: (params) => (
        <span
          style={{
            fontWeight: "bold",
            width: "100%",
            textAlign: "center",
            display: "block",
          }}
        >
          {params.value}
        </span>
      ),
    },
    {
      field: "auto_check_runtime",
      headerName: "Runtime Judge",
      minWidth: 140,
      flex: 1,
      headerAlign: "center",
      align: "center",
      renderCell: (params: any) => {
        const is_pass = params.value;
        return (
          <div
            className={`w-full m-1 h-6 rounded-full flex items-center justify-center  ${
              is_pass === "MEET OEE"
                ? "bg-lime-400 text-success-content text-center   "
                : is_pass === "NOT MEET OEE"
                ? "bg-error  text-center text-white "
                : ""
            }`}
          >
            {params.value}
          </div>
        );
      },
    },
    {
      field: "percent_rework",
      headerName: "Rework%",
      minWidth: 90,
      flex: 1,
      type: "number",
      headerAlign: "center",
      align: "center",
      renderCell: (params) => (
        <span
          style={{
            fontWeight: "bold",
            width: "100%",
            textAlign: "center",
            display: "block",
          }}
        >
          {params.value}
        </span>
      ),
    },
    {
      field: "judge_percer_rework",
      headerName: "Rework Judge",
      minWidth: 200,
      flex: 1,
      headerAlign: "center",
      align: "center",
      renderCell: (params: any) => {
        const is_pass = params.value;
        return (
          <div
            className={`w-full m-1 h-6 rounded-full flex items-center justify-center  ${
              is_pass === "GOOD MASK SELECTION"
                ? "bg-lime-400 text-success-content text-center   "
                : is_pass === "CHECK MATCHIN MASK"
                ? "bg-amber-200 text-center "
                : ""
            }`}
          >
            {params.value}
          </div>
        );
      },
    },
  ];

  return (
    <div className="p-4">
      <div className="grid grid-cols-4 mb-4">
        <div>
          <Daisyui_autocomplete
            options={uniqueMachine}
            value={selectMachine}
            onChange={setSelectMachine}
            label="Machine"
            optionKey="mc"
            placeholder="Select Machine NO"
            multiple
          />
        </div>
        <div className="col-start-5">
          <button
            onClick={fetchDataDialog}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Current machine status (all MC)
          </button>
        </div>
      </div>

      <div className="w-full">
        <Table_MUIX
          datas={tableData}
          columns={columns}
          not_show_Count={false}
          loading={loadingTable}
          height={650}
        />
      </div>

      <PosmItemDialog
        open={openDialog}
        onClose={handleCloseDialog}
        itemCode={selectedItemCode}
        tableData={dataDialog}
        handleMcClick={handleMcClick}
      />

      <ChartDialog
        open={openChartDialog}
        onClose={handleCloseChartDialog}
        data={chartData}
        title={`Chart for Machine: ${selectedMc}`}
      />
    </div>
  );
};

export default LPI_process_output_monitoring;

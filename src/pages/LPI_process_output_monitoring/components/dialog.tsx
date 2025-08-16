import React from "react";
import { Dialog, DialogTitle, DialogContent, Button } from "@mui/material";
import Table_MUIX from "../components/Table_MUI";
import { GridColDef } from "@mui/x-data-grid";

interface PosmItemData {
  id: string;
  ldwp_item: string;
  ldwp_inv: string;
  ldwp_doc: string;
  ldwp_supp: string;
  ldwp_qty: number;
  total_sus_stock_pcs: number;
  ldwp_exp_date: string;
}

interface PosmItemDialogProps {
  open: boolean;
  onClose: () => void;
  itemCode: string | null;
  tableData: PosmItemData[];
  loading?: boolean;
  handleMcClick: (row: any) => void; // เพิ่ม
}

const PosmItemDialog: React.FC<PosmItemDialogProps> = ({
  open,
  onClose,
  itemCode,
  tableData,
  loading = false,
  handleMcClick,
}) => {
  const columns: GridColDef[] = [
    {
      field: "period",
      headerName: "Period",
      minWidth: 180,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "mc",
      headerName: "Machine",
      minWidth: 140,
      headerAlign: "center",
      align: "center",
      renderCell: (params: any) => {
        return (
          <span
            onClick={() => handleMcClick(params.value)}
            className="text-blue-500 cursor-pointer underline"
          >
            {params.value}
          </span>
        );
      },
    },
    {
      field: "run_time_min",
      headerName: "Run (min)",
      minWidth: 110,
      type: "number",
      headerAlign: "center",
      align: "center",
    },

    {
      field: "now_run_prd",
      headerName: "Run Product",
      minWidth: 180,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "now_run_lot",
      headerName: "Run Lot",
      minWidth: 140,
      headerAlign: "center",
      align: "center",
    },
    {
      field: "exp_sht",
      headerName: "EXP SHT",
      minWidth: 100,
      type: "number",
      headerAlign: "center",
      align: "center",
    },
    {
      field: "no_exp_sht",
      headerName: "No EXP SHT",
      minWidth: 120,
      type: "number",
      headerAlign: "center",
      align: "center",
    },
    {
      field: "total_output_sht",
      headerName: "Total SHT",
      minWidth: 120,
      type: "number",
      headerAlign: "center",
      align: "center",
    },
    // {
    //   field: "ev_output",
    //   headerName: "EV Output",
    //   minWidth: 120,
    //   headerAlign: "center",
    //   align: "center",
    //   renderCell: (params: any) => {
    //     const is_pass = params.value;
    //     return (
    //       <div
    //         className={`w-full h-6 flex items-center justify-center rounded-full ${
    //           is_pass === "KEEP"
    //             ? "bg-lime-400 text-success-content"
    //             : is_pass === "NOT KEEP"
    //             ? "bg-red-500 text-white"
    //             : ""
    //         }`}
    //       >
    //         {params.value}
    //       </div>
    //     );
    //   },
    // },
    {
      field: "percent_retry_exp",
      headerName: "Retry (%)",
      minWidth: 120,
      type: "number",
      headerAlign: "center",
      align: "center",
    },
    {
      field: "judge_percer_rework",
      headerName: "Rework Judge",
      minWidth: 200,
      headerAlign: "center",
      align: "center",
      renderCell: (params: any) => {
        const judge = params.value;
        return (
          <div
            className={`w-full h-6 flex items-center justify-center rounded-full ${
              judge === "GOOD MASK SELECTION"
                ? "bg-lime-400 text-success-content"
                : judge === "CHECK MATCHIN MASK"
                ? "bg-amber-200"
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
    <Dialog open={open} onClose={onClose} maxWidth="xl" fullWidth>
      <DialogTitle>Current machine status : {itemCode}</DialogTitle>
      <DialogContent>
        <Table_MUIX
          datas={tableData}
          columns={columns}
          not_show_Count={false}
          loading={loading}
          height={720}
        />
        <Button onClick={onClose} sx={{ mt: 2 }}>
          Close
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default PosmItemDialog;

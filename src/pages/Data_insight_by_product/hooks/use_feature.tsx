import { useState, useEffect } from "react";
import axios from "axios";
import dayjs from "dayjs";

// Define proper interfaces for your data
interface TableDataItem {
  id: string;
  mc: string;
  date_group: string;
  product_name: string;
  [key: string]: any; // for other properties
}

// interface ChartDataItem {
//   [key: string]: any; // Define based on your chart data structure
// }

interface DialogDataItem {
  product_name: string;
  id?: string;
  mc?: string;
  period?: string;
  sum_run_time?: number;
}

export const Use_feature = () => {
  const [loadingTable, setLoadingTable] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);
  const [tableData, setTableData] = useState<TableDataItem[]>([]);
  const [dialogData, setDialogData] = useState<DialogDataItem[]>([]);

  const [openDialog, setOpenDialog] = useState<boolean>(false);

  const fetchTableData = async () => {
    const url = `${
      import.meta.env.VITE_IP_API_NEST
    }/smart-runtime-lpi-lse/data-insight-by-product/get-data`;

    const params = {};

    try {
      setLoadingTable(true);
      const response = await axios.get(url, {
        params,
      });

      const DataWithID = response.data.data.map((item: any, idx: number) => ({
        id: `${item.mc}-${item.date_group}-${idx + 1}`,
        ...item,
      }));
      setTableData(DataWithID);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoadingTable(false);
    }
  };

  const handleClickProductName = (product_name: string, date_group: string) => {
    if (!tableData) return;

    const filteredData = tableData.filter(
      (row) =>
        row.product_name === product_name &&
        dayjs(row.date_group).isSame(dayjs(date_group), "day")
    );
    console.log(filteredData);
    setDialogData(filteredData);

    setOpenDialog(true);
  };

  useEffect(() => {
    fetchTableData();
  }, []);

  return {
    loadingTable,
    setLoadingTable,

    error,
    setError,

    tableData,
    setTableData,

    dialogData,
    setDialogData,
    openDialog,
    setOpenDialog,

    handleClickProductName,
    fetchTableData,
  };
};

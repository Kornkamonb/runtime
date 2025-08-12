import { useState, useEffect } from "react";
import axios from "axios";
import qs from "qs";

export const Use_feature = () => {
  const [selectMachine, setSelectMachine] = useState<string | string[]>("");
  const [uniqueMachine, setUniqueMachine] = useState<{ mc: string }[]>([]);
  const [loadingTable, setLoadingTable] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);
  const [tableData, setTableData] = useState<[]>([]);
  const [dataDialog, setDataDialog] = useState<[]>([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedItemCode, setSelectedItemCode] = useState<string | null>(null);
  const [chartData, setChartData] = useState<[]>([]);

  const [selectedMc, setSelectedMc] = useState<string | null>(null);
  const [openChartDialog, setOpenChartDialog] = useState(false);

  const handleMcClick = (mc: string) => {
    fetchChartData(mc); // ดึงข้อมูลกราฟด้วย mc ที่คลิก
    setSelectedMc(mc);
    setOpenChartDialog(true);
    // setOpenDialog(false);
  };

  const handleCloseChartDialog = () => {
    setOpenChartDialog(false);
  };

  const fetchUniqueMachine = async () => {
    const url = `${
      import.meta.env.VITE_IP_API_NEST
    }/smart-runtime-lpi-lse/smart-lpi-output-monitor/unique-machine`;

    try {
      setLoadingTable(true);
      const response = await axios.get(url);

      const rawMachines: string[] = response.data.data || [];

      // แปลงเป็น object ที่เหมาะกับ optionKey เช่น { mc: "W-32-02_L" }
      const formatted = rawMachines.map((mc) => ({ mc }));

      setUniqueMachine(formatted); // ส่งเข้า Autocomplete
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoadingTable(false);
    }
  };

  const fetchTableData = async () => {
    const url = `${
      import.meta.env.VITE_IP_API_NEST
    }/smart-runtime-lpi-lse/smart-lpi-output-monitor/get-table`;

    const params = {
      mc: selectMachine,
    };

    try {
      setLoadingTable(true);
      const response = await axios.get(url, {
        params,
        paramsSerializer: (params) =>
          qs.stringify(params, { arrayFormat: "repeat" }), // ✅ สำคัญมาก
      });
      setTableData(response.data.data);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoadingTable(false);
    }
  };

  const fetchDataDialog = async () => {
    const url = `${
      import.meta.env.VITE_IP_API_NEST
    }/smart-runtime-lpi-lse/smart-lpi-output-monitor/get-data-dialog`;

    try {
      setLoadingTable(true);
      const response = await axios.get(url);
      setDataDialog(response.data.data); // ส่งเข้า Autocomplete
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoadingTable(false);
      setOpenDialog(true);
    }
  };

  const fetchChartData = async (mc: string) => {
    const url = `${
      import.meta.env.VITE_IP_API_NEST
    }/smart-runtime-lpi-lse/smart-lpi-output-monitor/get-chart-data`;

    try {
      setLoadingTable(true);
      const response = await axios.get(url, {
        params: { mc },
      });
      setChartData(response.data.data);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoadingTable(false);
    }
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  useEffect(() => {
    fetchUniqueMachine();
  }, []);

  useEffect(() => {
    if (!selectMachine || selectMachine.length === 0) {
      setTableData([]);
      return;
    } else {
      fetchTableData();
    }
  }, [selectMachine]);

  return {
    selectMachine,
    setSelectMachine,

    uniqueMachine,
    setUniqueMachine,

    loadingTable,
    setLoadingTable,

    error,
    setError,

    tableData,
    setTableData,

    dataDialog,
    openDialog,

    selectedItemCode,

    handleCloseDialog,

    fetchDataDialog,
    setSelectedItemCode,
    chartData,

    handleMcClick,
    openChartDialog,

    handleCloseChartDialog,

    selectedMc,
    setSelectedMc,
  };
};

import axios from "axios";
import { useState, useEffect } from "react";

export const Use_feature = () => {
  const [chartData, setChartData] = useState<[]>([]);
  const [error, setError] = useState<boolean>(false);
  const [loadingTable, setLoadingTable] = useState<boolean>(false);

  const fetchChartData = async () => {
    const url = `${
      import.meta.env.VITE_IP_API_NEST
    }/smart-runtime-lpi-lse/data-insight/get-data`;

    try {
      setLoadingTable(true);
      const response = await axios.get(url);
      const chartDataWithID = response.data.data.map(
        (item: any, index: number) => ({
          id: `${item.mc}-${item.date_group}`, // หรือ index + 1 ก็ได้
          ...item,
        })
      );

      setChartData(chartDataWithID);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoadingTable(false);
    }
  };

  useEffect(() => {
    fetchChartData();
  }, []);

  return {
    chartData,
    setChartData,
    loadingTable,
  };
};

import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

// Title mappings for paths
const titleMap = {
  "/smart-runtime-lpi-lse/LPI-process-output-monitoring":
    "LPI Process Output Monitoring",
  "/smart-runtime-lpi-lse/Data-insight": "Data insight (Today)",
  "/smart-runtime-lpi-lse/Data-insight-yesterday": "Data insight (Yesterday)",
};

function Title() {
  const location = useLocation();
  const [title, setTitle] = useState("");

  useEffect(() => {
    // Update title based on the current path
    setTitle(titleMap[location.pathname]);
  }, [location]);

  return <a className="font-semibold  mx-4">{title}</a>;
}

export default Title;

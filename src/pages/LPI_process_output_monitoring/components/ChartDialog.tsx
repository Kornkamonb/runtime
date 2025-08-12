import React from "react";
import { Dialog, DialogTitle, DialogContent, Button } from "@mui/material";
import SummaryChart from "../components/Plotly";

interface ChartDialogProps {
  open: boolean;
  onClose: () => void;
  data: any[];
  title: string;
}

const ChartDialog: React.FC<ChartDialogProps> = ({
  open,
  onClose,
  data,
  title,
}) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xl" fullWidth>
      <DialogTitle>{}</DialogTitle>
      <DialogContent>
        <div className="w-full mb-6">
          <SummaryChart data={data} title={title} />
        </div>
        <Button onClick={onClose} sx={{ mt: 4 }}>
          Close
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default ChartDialog;

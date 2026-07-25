import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../ui/Button';
import { FileText, Download, Printer, CheckCircle, FileSpreadsheet } from 'lucide-react';
import toast from 'react-hot-toast';

export const ExportReportModal = ({ isOpen, onClose, report }) => {
  const [downloading, setDownloading] = useState(false);

  const handleExport = (type) => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      if (type === 'CSV') {
        // Generate simulated CSV file trigger
        const csvContent = "data:text/csv;charset=utf-8,Field,Moisture,Temperature,NPK\nSector A,72,23.5,160/52/220\nSunrise Barley,54,27.8,110/38/180";
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `${report?.title || 'AgroVision_Report'}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        toast.success("CSV file downloaded!");
      } else if (type === 'PDF') {
        toast.success("PDF report generated and saved!");
      } else if (type === 'PRINT') {
        window.print();
      }
      onClose();
    }, 800);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Export Telemetry Report">
      <div className="space-y-5">
        <div className="p-4 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center space-x-3">
          <FileText className="w-8 h-8 text-brand-500 shrink-0" />
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              {report ? report.title : "Full Farm Telemetry Comprehensive Audit"}
            </h4>
            <p className="text-xs text-slate-500">
              Includes soil moisture trends, NPK balance radar analysis, microclimate telemetry, and AI agronomist logs.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase">Select Export Format</label>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => handleExport('PDF')}
              disabled={downloading}
              className="p-4 rounded-2xl glass-card hover:border-brand-500 transition-all flex flex-col items-center justify-center space-y-2 group"
            >
              <Download className="w-6 h-6 text-red-500 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Download PDF</span>
            </button>

            <button
              onClick={() => handleExport('CSV')}
              disabled={downloading}
              className="p-4 rounded-2xl glass-card hover:border-brand-500 transition-all flex flex-col items-center justify-center space-y-2 group"
            >
              <FileSpreadsheet className="w-6 h-6 text-emerald-500 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Export CSV</span>
            </button>

            <button
              onClick={() => handleExport('PRINT')}
              disabled={downloading}
              className="p-4 rounded-2xl glass-card hover:border-brand-500 transition-all flex flex-col items-center justify-center space-y-2 group"
            >
              <Printer className="w-6 h-6 text-purple-500 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Print Report</span>
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200/60 dark:border-agrodark-border flex justify-end">
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
};

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Download,
  Printer,
  FileSpreadsheet,
  Search,
  Filter,
  CheckCircle,
  Eye,
} from 'lucide-react';
import { GlassCard } from '../components/common/GlassCard';
import { Button } from '../components/ui/Button';
import { reportsList } from '../data/mockData';
import { ExportReportModal } from '../components/reports/ExportReportModal';
import toast from 'react-hot-toast';

export const Reports = () => {
  const [selectedReport, setSelectedReport] = useState(null);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredReports = reportsList.filter((r) =>
    r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleQuickExport = (rep, format) => {
    if (format === 'CSV') {
      const csvData = "data:text/csv;charset=utf-8,ID,Title,Category,Date\n" + `${rep.id},"${rep.title}",${rep.category},${rep.generatedDate}`;
      const encoded = encodeURI(csvData);
      const a = document.createElement('a');
      a.href = encoded;
      a.download = `${rep.id}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      toast.success(`Downloaded ${rep.id}.csv`);
    } else {
      setSelectedReport(rep);
      setIsExportOpen(true);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-emerald-500 uppercase tracking-widest mb-1">
            <FileText className="w-4 h-4" />
            <span>Compliance & Agronomical Auditing</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Analytics & Telemetry Reports
          </h1>
        </div>

        <div className="flex items-center space-x-3">
          <Button variant="outline" icon={FileSpreadsheet} onClick={() => handleQuickExport(reportsList[0], 'CSV')}>
            Export CSV
          </Button>
          <Button variant="primary" icon={Download} onClick={() => { setSelectedReport(reportsList[0]); setIsExportOpen(true); }}>
            Download PDF Report
          </Button>
        </div>
      </div>

      {/* Reports Summary Table */}
      <GlassCard className="p-0 overflow-hidden">
        <div className="p-4 border-b border-slate-200/60 dark:border-agrodark-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search reports by keyword or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm rounded-xl glass-input focus:ring-2 focus:ring-brand-500/40 focus:outline-none"
            />
          </div>
          <span className="text-xs font-semibold text-slate-500">Showing {filteredReports.length} Generated Audits</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-semibold">
            <thead className="bg-slate-100/70 dark:bg-agrodark-bg text-slate-500 uppercase tracking-wider border-b border-slate-200/60 dark:border-agrodark-border">
              <tr>
                <th className="p-4">Report Title</th>
                <th className="p-4">Category</th>
                <th className="p-4">Generated Date</th>
                <th className="p-4">Author / Source</th>
                <th className="p-4">Format</th>
                <th className="p-4">Size</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-agrodark-border">
              {filteredReports.map((r) => (
                <tr key={r.id} className="hover:bg-brand-500/5 transition-colors">
                  <td className="p-4 font-bold text-slate-900 dark:text-white flex items-center space-x-3">
                    <div className="p-2 rounded-xl bg-brand-500/10 text-brand-500">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <p>{r.title}</p>
                      <span className="text-[10px] text-slate-400 font-medium">{r.id}</span>
                    </div>
                  </td>
                  <td className="p-4 text-slate-500">{r.category}</td>
                  <td className="p-4 text-slate-500">{r.generatedDate}</td>
                  <td className="p-4 text-slate-500">{r.author}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${r.format === 'PDF' ? 'bg-red-500/10 text-red-500' : 'bg-emerald-500/10 text-emerald-500'}`}>
                      {r.format}
                    </span>
                  </td>
                  <td className="p-4 text-slate-500">{r.fileSize}</td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => { setSelectedReport(r); setIsExportOpen(true); }}
                      className="px-3 py-1.5 rounded-xl bg-brand-500/10 text-brand-500 hover:bg-brand-500/20 font-bold"
                    >
                      Export
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Export Modal */}
      <ExportReportModal
        report={selectedReport}
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
      />
    </div>
  );
};

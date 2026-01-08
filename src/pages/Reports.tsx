import { useState } from "react";
import { Download, FileText } from "lucide-react";
import { PageShell } from "../components/layout/PageShell";
import { Card } from "../components/common/Card";
import { Button } from "../components/common/Button";
import { Select } from "../components/common/Select";
import { DateRangePicker } from "../components/dashboard/DateRangePicker";
import { useUIStore } from "../state/uiStore";
import { startOfDay, endOfDay, subDays } from "date-fns";
import type { DateRange } from "../mock/types";

const savedReports = [
  {
    id: "1",
    name: "Weekly Growth",
    description: "MRR and user growth over the last week",
  },
  {
    id: "2",
    name: "Churn Analysis",
    description: "Detailed churn metrics and trends",
  },
  {
    id: "3",
    name: "Channel Performance",
    description: "Acquisition channel breakdown",
  },
];

export function Reports() {
  const { addToast } = useUIStore();
  const [dateRange, setDateRange] = useState<DateRange>({
    start: startOfDay(subDays(new Date(), 30)),
    end: endOfDay(new Date()),
  });
  const [selectedPlan, setSelectedPlan] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");

  const handleGenerateReport = () => {
    addToast({
      type: "info",
      message: "Report generation started. This is a mock action.",
    });
  };

  const handleExportCSV = () => {
    addToast({
      type: "success",
      message: "CSV export started. This is a mock action.",
    });
  };

  const handleExportPDF = () => {
    addToast({
      type: "info",
      message: "PDF export is not implemented in this demo.",
    });
  };

  return (
    <PageShell
      title="Reports"
      description="Generate and export analytics reports"
      actions={
        <Button variant="primary" onClick={handleGenerateReport}>
          Generate Report
        </Button>
      }
    >
      <div className="space-y-6">
        {/* Saved Reports */}
        <Card>
          <h2 className="text-lg font-semibold text-text mb-4">
            Saved Reports
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {savedReports.map((report) => (
              <Card
                key={report.id}
                className="cursor-pointer hover:border-accent transition-colors"
              >
                <div className="flex items-start gap-3">
                  <FileText className="w-5 h-5 text-accent mt-0.5" />
                  <div className="flex-1">
                    <h3 className="font-medium text-text mb-1">
                      {report.name}
                    </h3>
                    <p className="text-sm text-muted">{report.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Card>

        {/* Filters */}
        <Card>
          <h2 className="text-lg font-semibold text-text mb-4">
            Report Filters
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Date Range
              </label>
              <DateRangePicker value={dateRange} onChange={setDateRange} />
            </div>
            <Select
              label="Plan"
              value={selectedPlan}
              onChange={(e) => setSelectedPlan(e.target.value)}
              options={[
                { value: "", label: "All Plans" },
                { value: "free", label: "Free" },
                { value: "pro", label: "Pro" },
                { value: "business", label: "Business" },
              ]}
            />
            <Select
              label="Region"
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              options={[
                { value: "", label: "All Regions" },
                { value: "us", label: "United States" },
                { value: "eu", label: "Europe" },
                { value: "asia", label: "Asia" },
              ]}
            />
          </div>
        </Card>

        {/* Export Options */}
        <Card>
          <h2 className="text-lg font-semibold text-text mb-4">
            Export Options
          </h2>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={handleExportCSV}>
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
            <Button variant="secondary" onClick={handleExportPDF}>
              <FileText className="w-4 h-4 mr-2" />
              Export PDF
            </Button>
          </div>
        </Card>
      </div>
    </PageShell>
  );
}

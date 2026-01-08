import { useState, useEffect } from "react";
import { Calendar, ChevronDown } from "lucide-react";
import { Button } from "../common/Button";
import { Card } from "../common/Card";
import { cn } from "../../utils/cn";
import { subDays, format, startOfDay, endOfDay } from "date-fns";
import type { DateRange } from "../../mock/types";

const presets = [
  { label: "Last 7 days", days: 7 },
  { label: "Last 30 days", days: 30 },
  { label: "Last 90 days", days: 90 },
];

interface DateRangePickerProps {
  value?: DateRange;
  onChange?: (range: DateRange) => void;
}

export function DateRangePicker({ value, onChange }: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedRange, setSelectedRange] = useState<DateRange>(
    value || {
      start: startOfDay(subDays(new Date(), 30)),
      end: endOfDay(new Date()),
    }
  );

  // Sync with external value changes
  useEffect(() => {
    if (value) {
      setSelectedRange(value);
    }
  }, [value]);

  const handlePreset = (days: number) => {
    const now = new Date();
    const range = {
      start: startOfDay(subDays(now, days)),
      end: endOfDay(now),
    };
    setSelectedRange(range);
    // Call onChange immediately to trigger updates
    if (onChange) {
      onChange(range);
    }
    setIsOpen(false);
  };

  const formatRange = (range: DateRange) => {
    return `${format(range.start, "MMM d")} - ${format(
      range.end,
      "MMM d, yyyy"
    )}`;
  };

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="gap-2"
      >
        <Calendar className="w-4 h-4" />
        <span className="hidden xl:inline">{formatRange(selectedRange)}</span>
        <span className="xl:hidden">Date Range</span>
        <ChevronDown className="w-4 h-4" />
      </Button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <Card className="absolute right-0 top-full mt-2 w-64 z-20">
            <div className="space-y-2">
              <p className="text-sm font-medium text-text mb-3">Quick Select</p>
              {presets.map((preset) => (
                <button
                  key={preset.days}
                  onClick={() => handlePreset(preset.days)}
                  className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-surface-elevated text-text transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </Card>
        </>
      )}
    </div>
  );
}

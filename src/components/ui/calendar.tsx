import * as React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface CalendarProps {
  selected?: Date;
  onSelect?: (date: Date | undefined) => void;
  className?: string;
}

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const Calendar: React.FC<CalendarProps> = ({
  selected,
  onSelect,
  className = '',
}) => {
  const initialDate = selected ?? new Date();
  const [viewYear, setViewYear] = React.useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = React.useState(initialDate.getMonth());

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

  const today = new Date();
  const isSameDay = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const cells: { day: number; inMonth: boolean; date: Date }[] = [];

  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    const d = daysInPrevMonth - i;
    cells.push({
      day: d,
      inMonth: false,
      date: new Date(viewYear, viewMonth - 1, d),
    });
  }

  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      day: d,
      inMonth: true,
      date: new Date(viewYear, viewMonth, d),
    });
  }

  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) {
    cells.push({
      day: d,
      inMonth: false,
      date: new Date(viewYear, viewMonth + 1, d),
    });
  }

  return (
    <div className={`p-3 bg-surface text-text rounded-[12px] w-[280px] select-none ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          onClick={prevMonth}
          aria-label="Previous month"
          className="inline-flex h-7 w-7 items-center justify-center rounded-[8px] border border-border bg-surface hover:bg-bg text-text-secondary cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="text-sm font-semibold text-primary">
          {MONTHS[viewMonth]} {viewYear}
        </span>
        <button
          type="button"
          onClick={nextMonth}
          aria-label="Next month"
          className="inline-flex h-7 w-7 items-center justify-center rounded-[8px] border border-border bg-surface hover:bg-bg text-text-secondary cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center mb-1">
        {DAYS.map((d) => (
          <div key={d} className="text-[11px] font-medium text-text-secondary py-1">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {cells.map((cell, idx) => {
          const isSelected = selected ? isSameDay(cell.date, selected) : false;
          const isToday = isSameDay(cell.date, today);

          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelect?.(cell.date)}
              className={`h-8 w-8 mx-auto rounded-[8px] text-xs font-medium flex items-center justify-center transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-accent text-white font-semibold'
                  : isToday
                  ? 'bg-bg text-primary font-semibold border border-border'
                  : cell.inMonth
                  ? 'text-text hover:bg-bg'
                  : 'text-text-secondary/40 hover:bg-bg/50'
              }`}
            >
              {cell.day}
            </button>
          );
        })}
      </div>
    </div>
  );
};

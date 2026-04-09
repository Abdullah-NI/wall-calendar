import React from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { getMonthName } from '../../utils/dateHelpers';
import { useTheme } from '../../contexts/ThemeContext';

/**
 * Header component - displays month/year and navigation buttons
 * ✨ ENHANCED: Dark mode support
 */
export function Header({ year, month, onPrevMonth, onNextMonth, onMonthYearChange }) {
  const { theme } = useTheme();
  // 🔧 EXTENDED: Year range from 1990 to 2050 (61 years)
  const years = Array.from({ length: 61 }, (_, i) => 1990 + i);
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handleMonthChange = (e) => {
    const newMonth = parseInt(e.target.value);
    onMonthYearChange(year, newMonth);
  };

  const handleYearChange = (e) => {
    const newYear = parseInt(e.target.value);
    onMonthYearChange(newYear, month);
  };

  return (
    <div className="space-y-4 mb-8">
      {/* Navigation buttons row */}
      <div className="flex items-center justify-between">
        <button
          onClick={onPrevMonth}
          className="p-3 rounded-xl shadow-sm border border-border bg-card text-foreground transition-all duration-200 hover:bg-[var(--muted)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
          aria-label="Previous month"
        >
          <ChevronLeft className="w-6 h-6 transition-colors" />
        </button>

        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground transition-colors duration-300">
            {getMonthName(month)} {year}
          </h2>
          <div className="h-1 w-24 rounded-full mx-auto mt-2 shadow-sm bg-[var(--primary)]" />
        </div>

        <button
          onClick={onNextMonth}
          className="p-3 rounded-xl shadow-sm border border-border bg-card text-foreground transition-all duration-200 hover:bg-[var(--muted)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
          aria-label="Next month"
        >
          <ChevronRight className="w-6 h-6 transition-colors" />
        </button>
      </div>

     
      <div className="flex items-center justify-center gap-3">
        <Calendar className="w-4 h-4 text-[var(--muted-foreground)]" />
        
        <select
          value={month}
          onChange={handleMonthChange}
          className="px-3 py-1.5 border rounded-lg text-sm font-medium cursor-pointer shadow-sm transition-all duration-300 bg-card border-border text-foreground hover:border-[var(--primary)] focus:ring-[var(--primary)] focus:outline-none focus:ring-2 focus:border-transparent"
        >
          {months.map((monthName, idx) => (
            <option key={idx} value={idx}>
              {monthName}
            </option>
          ))}
        </select>

        <select
          value={year}
          onChange={handleYearChange}
          className="px-3 py-1.5 border rounded-lg text-sm font-medium cursor-pointer shadow-sm transition-all duration-300 bg-card border-border text-foreground hover:border-[var(--primary)] focus:ring-[var(--primary)] focus:outline-none focus:ring-2 focus:border-transparent"
        >
          {years.map((yr) => (
            <option key={yr} value={yr}>
              {yr}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
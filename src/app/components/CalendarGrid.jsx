import React from 'react';
import { getDayNames, getCalendarGrid } from '../../utils/dateHelpers';
import { Day } from './Day';
import { useTheme } from '../../contexts/ThemeContext';

/**
 * CalendarGrid component - renders the calendar grid with days
 * ✨ ENHANCED: Dark mode support, passes notesData to Day components
 */
export function CalendarGrid({ year, month, startDate, endDate, onDateClick, disablePast, notesData }) {
  const { theme } = useTheme();
  const dayNames = getDayNames();
  const grid = getCalendarGrid(year, month);

  return (
    <div className="w-full">
      {/* Day names header */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {dayNames.map((day) => (
          <div
            key={day}
            className="text-center text-xs font-semibold uppercase tracking-wider py-2 transition-colors duration-300 text-[var(--muted-foreground)]"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {grid.map((date, index) => (
          <Day
            key={index}
            date={date}
            startDate={startDate}
            endDate={endDate}
            onDateClick={onDateClick}
            disablePast={disablePast}
            notesData={notesData}
          />
        ))}
      </div>
    </div>
  );
}
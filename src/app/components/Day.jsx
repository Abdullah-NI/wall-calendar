import React, { useState } from 'react';
import { isSameDay, isDateInRange, isToday, isPastDate, formatDate } from '../../utils/dateHelpers';
import { getHolidayForDate } from '../../utils/holidays';
import { getSingleDateNote, getDateRangeNote } from '../../utils/notesStorage';
import { useTheme } from '../../contexts/ThemeContext';

/**
 * Day component - renders a single day cell in the calendar grid
 * ✨ ENHANCED: Multiple color states for different note types
 * ✨ NEW: Shows single date notes (green), range notes (purple), holidays (orange)
 * ✨ NEW: Past dates enabled, smooth hover effects
 */
export function Day({ date, startDate, endDate, onDateClick, disablePast = false, notesData }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const { theme } = useTheme();

  if (!date) {
    return <div className="aspect-square" />;
  }

  const isStart = isSameDay(date, startDate);
  const isEnd = isSameDay(date, endDate);
  const inRange = startDate && endDate && isDateInRange(date, startDate, endDate);
  const today = isToday(date);
  const past = isPastDate(date);
  const holiday = getHolidayForDate(date);

  // 🎨 NEW: Check if date has notes (different colors!)
  const singleNote = getSingleDateNote(date);
  const rangeNote = getDateRangeNote(date);
  const hasNote = singleNote || rangeNote;

  const handleClick = () => {
    // ✨ FIXED: Past dates are now clickable!
    if (!disablePast || !past) {
      onDateClick(date);
    }
  };

  // 🎨 Color priority system
  let colorClasses = '';
  
  if (theme === 'dark') {
    // Dark mode colors
    if (isStart || isEnd) {
      colorClasses = 'bg-[var(--secondary)] text-[var(--secondary-foreground)] shadow-lg scale-105';
    } else if (inRange) {
      colorClasses = 'bg-[var(--selected-range)] text-[var(--foreground)]';
    } else if (singleNote) {
      colorClasses = 'bg-[#0f3d2f] text-[#d1fae5] border border-[#166534]';
    } else if (rangeNote && !inRange) {
      colorClasses = 'bg-[#312e81] text-[#e0d7ff] border border-[#7c3aed]';
    } else if (holiday) {
      colorClasses = 'bg-[#7c2d12] text-[#fed7aa] border border-[#fb923c]';
    } else if (today) {
      colorClasses = 'ring-2 ring-[var(--secondary)] ring-inset bg-[var(--note-range)] text-[var(--foreground)]';
    } else if (past) {
      colorClasses = 'text-[var(--muted-foreground)] bg-[var(--muted)] hover:bg-[#273449]';
    } else {
      colorClasses = 'text-[var(--foreground)] hover:bg-[var(--muted)]';
    }
  } else {
    // Light mode colors
    if (isStart || isEnd) {
      colorClasses = 'bg-[var(--primary)] text-[var(--primary-foreground)] shadow-lg scale-105';
    } else if (inRange) {
      colorClasses = 'bg-[var(--selected-range)] text-[var(--foreground)]';
    } else if (singleNote) {
      colorClasses = 'bg-[var(--single-note)] text-[var(--foreground)] border border-[#86efac]';
    } else if (rangeNote && !inRange) {
      colorClasses = 'bg-[#ede9fe] text-[#4c1d95] border border-[#c4b5fd]';
    } else if (holiday) {
      colorClasses = 'bg-[#fef9c3] text-[#92400e] border border-[#f59e0b]';
    } else if (today) {
      colorClasses = 'ring-2 ring-[var(--secondary)] ring-inset bg-[var(--note-range)] text-[var(--foreground)]';
    } else if (past) {
      colorClasses = 'text-[var(--muted-foreground)] bg-[var(--muted)] hover:bg-[var(--selected-range)]';
    } else {
      colorClasses = 'text-[var(--foreground)] hover:bg-[var(--muted)]';
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={disablePast && past}
      onMouseEnter={() => (holiday || hasNote) && setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      className={`
        aspect-square relative flex items-center justify-center
        text-sm font-semibold transition-all duration-200
        rounded-lg cursor-pointer hover:scale-105
        ${colorClasses}
        ${disablePast && past ? 'cursor-not-allowed opacity-50' : ''}
      `}
    >
      <span className="relative z-10">{date.getDate()}</span>
      
      {/* Today indicator dot */}
      {today && !isStart && !isEnd && !hasNote && (
        <div className={`absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full animate-pulse ${
          theme === 'dark' ? 'bg-cyan-400' : 'bg-blue-500'
        }`} />
      )}
      
      {/* Single note indicator (green dot) */}
      {singleNote && !isStart && !isEnd && !inRange && (
        <div className={`absolute top-1 right-1 w-2 h-2 rounded-full shadow-sm ${
          theme === 'dark' ? 'bg-emerald-400' : 'bg-emerald-500'
        }`} />
      )}

      {/* Range note indicator (purple dot) */}
      {rangeNote && !inRange && !singleNote && !isStart && !isEnd && (
        <div className={`absolute top-1 right-1 w-2 h-2 rounded-full shadow-sm ${
          theme === 'dark' ? 'bg-purple-400' : 'bg-purple-500'
        }`} />
      )}
      
      {/* Holiday indicator (orange dot) */}
      {holiday && !isStart && !isEnd && !hasNote && (
        <div className={`absolute top-1 right-1 w-2 h-2 rounded-full shadow-sm ${
          theme === 'dark' ? 'bg-orange-400' : 'bg-orange-500'
        }`} />
      )}

      {/* Tooltip for holidays and notes */}
      {(holiday || hasNote) && showTooltip && (
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 px-3 py-2 rounded-lg shadow-xl whitespace-nowrap z-50 pointer-events-none border border-border text-xs bg-card text-foreground">
          {holiday && <div className="font-bold">🎉 {holiday}</div>}
          {singleNote && <div className="text-emerald-300">📝 {singleNote.text.substring(0, 30)}...</div>}
          {rangeNote && !singleNote && <div className="text-purple-300">📅 {rangeNote.text.substring(0, 30)}...</div>}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rotate-45 bg-card" />
        </div>
      )}
      
      {/* Range visual connectors */}
      {inRange && (
        <>
          {!isStart && (
            <div className="absolute left-0 top-1 bottom-1 w-1/2 bg-[var(--selected-range)]" />
          )}
          {!isEnd && (
            <div className="absolute right-0 top-1 bottom-1 w-1/2 bg-[var(--selected-range)]" />
          )}
        </>
      )}
    </button>
  );
}

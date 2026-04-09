/**
 * Date utility functions for the calendar component
 */

/**
 * Get the number of days in a month
 */
export function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

/**
 * Get the day of week for the first day of the month (0 = Sunday, 1 = Monday, etc.)
 */
export function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}

/**
 * Get month name from month index
 */
export function getMonthName(month) {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return months[month];
}

/**
 * Get short month name from month index
 */
export function getShortMonthName(month) {
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];
  return months[month];
}

/**
 * Get day names
 */
export function getDayNames() {
  return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
}

/**
 * Check if two dates are the same day
 */
export function isSameDay(date1, date2) {
  if (!date1 || !date2) return false;
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}

/**
 * Check if date is between two dates (inclusive)
 */
export function isDateInRange(date, startDate, endDate) {
  if (!date || !startDate || !endDate) return false;
  const time = date.getTime();
  const start = startDate.getTime();
  const end = endDate.getTime();
  return time >= Math.min(start, end) && time <= Math.max(start, end);
}

/**
 * Check if date is today
 */
export function isToday(date) {
  const today = new Date();
  return isSameDay(date, today);
}

/**
 * Check if date is in the past
 */
export function isPastDate(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
}

/**
 * Format date as YYYY-MM-DD
 */
export function formatDate(date) {
  if (!date) return '';
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Parse date string (YYYY-MM-DD) to Date object
 */
export function parseDate(dateString) {
  if (!dateString) return null;
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
}

/**
 * Get calendar grid data for a given month
 */
export function getCalendarGrid(year, month) {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  
  // Adjust for Monday start (0 = Monday, 6 = Sunday)
  const adjustedFirstDay = firstDay === 0 ? 6 : firstDay - 1;
  
  const grid = [];
  let day = 1;
  
  // Calculate total rows needed (6 rows max for calendar)
  const totalCells = Math.ceil((daysInMonth + adjustedFirstDay) / 7) * 7;
  
  for (let i = 0; i < totalCells; i++) {
    if (i < adjustedFirstDay || day > daysInMonth) {
      grid.push(null);
    } else {
      grid.push(new Date(year, month, day));
      day++;
    }
  }
  
  return grid;
}

/**
 * Navigate to next month
 */
export function getNextMonth(year, month) {
  if (month === 11) {
    return { year: year + 1, month: 0 };
  }
  return { year, month: month + 1 };
}

/**
 * Navigate to previous month
 */
export function getPreviousMonth(year, month) {
  if (month === 0) {
    return { year: year - 1, month: 11 };
  }
  return { year, month: month - 1 };
}

/**
 * Get storage key for notes
 */
export function getNotesStorageKey(year, month) {
  return `calendar-notes-${year}-${month}`;
}

/**
 * Get storage key for range notes
 */
export function getRangeNotesStorageKey(startDate, endDate) {
  return `calendar-range-notes-${formatDate(startDate)}-${formatDate(endDate)}`;
}

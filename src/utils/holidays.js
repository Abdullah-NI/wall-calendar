/**
 * Holiday data for calendar (India-focused + Global)
 * Format: "YYYY-MM-DD": "Holiday Name"
 * Extended range: 1990-2050
 */

// Helper to generate recurring holidays
const generateYearlyHolidays = () => {
  const allHolidays = {};
  
  // Fixed date holidays for years 1990-2050
  for (let year = 1990; year <= 2050; year++) {
    // January
    allHolidays[`${year}-01-01`] = "New Year's Day";
    allHolidays[`${year}-01-26`] = "Republic Day";
    
    // February
    allHolidays[`${year}-02-14`] = "Valentine's Day";
    
    // May
    allHolidays[`${year}-05-01`] = "May Day / Labour Day";
    
    // August
    allHolidays[`${year}-08-15`] = "Independence Day";
    
    // October
    allHolidays[`${year}-10-02`] = "Gandhi Jayanti";
    allHolidays[`${year}-10-31`] = "Halloween";
    
    // December
    allHolidays[`${year}-12-25`] = "Christmas";
    allHolidays[`${year}-12-31`] = "New Year's Eve";
  }
  
  return allHolidays;
};

// Variable date holidays (specific years)
const variableHolidays = {
  // 2024
  "2024-03-08": "Holi",
  "2024-03-29": "Good Friday",
  "2024-04-11": "Eid al-Fitr",
  "2024-06-17": "Eid al-Adha",
  "2024-10-12": "Dussehra",
  "2024-11-01": "Diwali",
  "2024-11-15": "Guru Nanak Jayanti",
  
  // 2025
  "2025-03-14": "Holi",
  "2025-03-31": "Eid al-Fitr",
  "2025-04-18": "Good Friday",
  "2025-06-07": "Eid al-Adha",
  "2025-10-02": "Dussehra",
  "2025-10-20": "Diwali",
  "2025-11-05": "Guru Nanak Jayanti",
  
  // 2026
  "2026-03-03": "Holi",
  "2026-03-20": "Eid al-Fitr",
  "2026-04-03": "Good Friday",
  "2026-05-27": "Eid al-Adha",
  "2026-10-22": "Dussehra",
  "2026-11-08": "Diwali",
  "2026-11-24": "Guru Nanak Jayanti",
  
  // 2027
  "2027-02-20": "Holi",
  "2027-03-09": "Eid al-Fitr",
  "2027-03-26": "Good Friday",
  "2027-05-16": "Eid al-Adha",
  "2027-10-11": "Dussehra",
  "2027-10-29": "Diwali",
  "2027-11-14": "Guru Nanak Jayanti",
};

export const holidays = {
  ...generateYearlyHolidays(),
  ...variableHolidays
};

/**
 * Get holiday name for a specific date
 * @param {Date} date - Date object
 * @returns {string|null} - Holiday name or null
 */
export function getHolidayForDate(date) {
  if (!date) return null;
  
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const dateString = `${year}-${month}-${day}`;
  
  return holidays[dateString] || null;
}

/**
 * Check if a date is a holiday
 * @param {Date} date - Date object
 * @returns {boolean} - True if holiday
 */
export function isHoliday(date) {
  return getHolidayForDate(date) !== null;
}

/**
 * Get all holidays for a specific month
 * @param {number} year - Year
 * @param {number} month - Month index (0-11)
 * @returns {Object} - Object with date strings as keys and holiday names as values
 */
export function getHolidaysForMonth(year, month) {
  const monthHolidays = {};
  const monthStr = String(month + 1).padStart(2, '0');
  const prefix = `${year}-${monthStr}`;
  
  Object.keys(holidays).forEach(dateStr => {
    if (dateStr.startsWith(prefix)) {
      monthHolidays[dateStr] = holidays[dateStr];
    }
  });
  
  return monthHolidays;
}
/**
 * Fixed image mapping for each month (12 images total)
 * Same image repeats every year for consistency
 * Based on Indian seasons and weather patterns
 */

export const monthImageMap = {
  // Winter months
  0: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=1200&q=85', // January - Winter snow
  1: 'https://images.unsplash.com/photo-1517299321609-52687d1bc55a?w=1200&q=85', // February - Winter mountains
  
  // Spring months
  2: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200&q=85', // March - Spring flowers
  3: 'https://images.unsplash.com/photo-1463130456064-77fda7f96d6b?w=1200&q=85', // April - Cherry blossoms (spring peak)
  
  // Hot summer months
  4: 'https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?w=1200&q=85', // May - Hot summer meadows
  5: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=85', // June - Peak summer heat
  
  // Monsoon/Rainy months
  6: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200&q=85', // July - Monsoon rains
  7: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=1200&q=85', // August - Rainy season greenery
  
  // Mild/pleasant months
  8: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=85', // September - Post-monsoon mild
  
  // Autumn months
  9: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=85', // October - Autumn colors (Diwali season)
  10: 'https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?w=1200&q=85', // November - Late autumn
  
  // Festive winter
  11: 'https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?w=1200&q=85', // December - Festive winter
};

/**
 * Get image URL for a specific month
 * Returns the SAME image for the same month every year
 * @param {number} month - Month index (0-11)
 * @returns {string} - Image URL
 */
export function getImageForMonth(month) {
  // Ensure valid month (0-11)
  const validMonth = month >= 0 && month <= 11 ? month : 0;
  return monthImageMap[validMonth];
}

/**
 * Get season name for a month (India-based)
 * @param {number} month - Month index (0-11)
 * @returns {string} - Season name
 */
export function getSeasonForMonth(month) {
  if (month === 11 || month === 0 || month === 1) return 'Winter';
  if (month >= 2 && month <= 4) return 'Spring';
  if (month >= 5 && month <= 6) return 'Summer (Hot)';
  if (month === 6 || month === 7) return 'Monsoon';
  if (month === 8) return 'Mild';
  return 'Autumn';
}
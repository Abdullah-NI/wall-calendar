/**
 * Enhanced Notes Storage System
 * Supports both single date and date range notes
 */

import { formatDate } from './dateHelpers';

const STORAGE_KEY = 'calendar-notes-v2';

/**
 * Get all notes from localStorage
 * @returns {Object} All notes data
 */
export function getAllNotes() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : {};
}

/**
 * Save all notes to localStorage
 * @param {Object} notes - Notes object
 */
export function saveAllNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

/**
 * Get storage key for a single date
 * @param {Date} date
 * @returns {string}
 */
export function getSingleDateKey(date) {
  return formatDate(date);
}

/**
 * Get storage key for a date range
 * @param {Date} startDate
 * @param {Date} endDate
 * @returns {string}
 */
export function getRangeKey(startDate, endDate) {
  const start = formatDate(startDate);
  const end = formatDate(endDate);
  // Always store with start <= end
  return start <= end ? `${start}_to_${end}` : `${end}_to_${start}`;
}

/**
 * Check if a key is a range key
 * @param {string} key
 * @returns {boolean}
 */
export function isRangeKey(key) {
  return key.includes('_to_');
}

/**
 * Parse a range key into start and end dates
 * @param {string} key
 * @returns {Object} { startDate, endDate }
 */
export function parseRangeKey(key) {
  if (!isRangeKey(key)) return null;
  const [start, end] = key.split('_to_');
  return {
    startDate: new Date(start),
    endDate: new Date(end)
  };
}

/**
 * Add or update a note for a single date
 * @param {Date} date
 * @param {string} text
 * @param {string} color - Optional color (green, blue, etc.)
 */
export function addSingleDateNote(date, text, color = 'green') {
  const notes = getAllNotes();
  const key = getSingleDateKey(date);
  notes[key] = {
    text,
    type: 'single',
    color,
    createdAt: new Date().toISOString()
  };
  saveAllNotes(notes);
}

/**
 * Add or update a note for a date range
 * @param {Date} startDate
 * @param {Date} endDate
 * @param {string} text
 * @param {string} color - Optional color
 */
export function addRangeNote(startDate, endDate, text, color = 'blue') {
  const notes = getAllNotes();
  const key = getRangeKey(startDate, endDate);
  notes[key] = {
    text,
    type: 'range',
    color,
    createdAt: new Date().toISOString()
  };
  saveAllNotes(notes);
}

/**
 * Get note for a specific date (single date note)
 * @param {Date} date
 * @returns {Object|null}
 */
export function getSingleDateNote(date) {
  const notes = getAllNotes();
  const key = getSingleDateKey(date);
  return notes[key] || null;
}

/**
 * Get note for a specific range
 * @param {Date} startDate
 * @param {Date} endDate
 * @returns {Object|null}
 */
export function getRangeNote(startDate, endDate) {
  const notes = getAllNotes();
  const key = getRangeKey(startDate, endDate);
  return notes[key] || null;
}

/**
 * Check if a date has a single note
 * @param {Date} date
 * @returns {boolean}
 */
export function dateHasNote(date) {
  return getSingleDateNote(date) !== null;
}

/**
 * Check if a date is part of any range
 * @param {Date} date
 * @returns {Object|null} Range note object if found
 */
export function getDateRangeNote(date) {
  const notes = getAllNotes();
  const dateTime = date.getTime();
  
  for (const [key, note] of Object.entries(notes)) {
    if (isRangeKey(key)) {
      const { startDate, endDate } = parseRangeKey(key);
      const start = Math.min(startDate.getTime(), endDate.getTime());
      const end = Math.max(startDate.getTime(), endDate.getTime());
      
      if (dateTime >= start && dateTime <= end) {
        return { key, ...note };
      }
    }
  }
  
  return null;
}

/**
 * Delete a note by key
 * @param {string} key
 */
export function deleteNote(key) {
  const notes = getAllNotes();
  delete notes[key];
  saveAllNotes(notes);
}

/**
 * Update a note by key
 * @param {string} key
 * @param {string} text
 * @param {string} color
 */
export function updateNote(key, text, color) {
  const notes = getAllNotes();
  if (notes[key]) {
    notes[key].text = text;
    if (color) notes[key].color = color;
    notes[key].updatedAt = new Date().toISOString();
    saveAllNotes(notes);
  }
}

/**
 * Get all notes for display (formatted)
 * @returns {Array} Array of note objects with parsed dates
 */
export function getAllNotesForDisplay() {
  const notes = getAllNotes();
  const result = [];
  
  for (const [key, note] of Object.entries(notes)) {
    if (isRangeKey(key)) {
      const { startDate, endDate } = parseRangeKey(key);
      result.push({
        key,
        ...note,
        startDate,
        endDate
      });
    } else {
      result.push({
        key,
        ...note,
        date: new Date(key)
      });
    }
  }
  
  return result.sort((a, b) => {
    const dateA = a.date || a.startDate;
    const dateB = b.date || b.startDate;
    return dateA - dateB;
  });
}

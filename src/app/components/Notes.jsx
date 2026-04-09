import React, { useState, useEffect } from 'react';
import { StickyNote, Plus, Edit2, Trash2, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { formatDate, isSameDay } from '../../utils/dateHelpers';
import { useTheme } from '../../contexts/ThemeContext';
import {
  getAllNotesForDisplay,
  addSingleDateNote,
  addRangeNote,
  deleteNote,
  updateNote,
  getSingleDateKey,
  getRangeKey
} from '../../utils/notesStorage';

/**
 * Enhanced Notes Component
 * ✨ NEW: Support single date and range notes
 * ✨ NEW: Edit and delete functionality
 * ✨ NEW: List all notes with filters
 * ✨ NEW: Dark mode support
 */
export function Notes({ year, month, startDate, endDate, onClearRange, notesData, onNotesUpdate }) {
  const { theme } = useTheme();
  const [noteText, setNoteText] = useState('');
  const [editingKey, setEditingKey] = useState(null);
  const [editingText, setEditingText] = useState('');
  const [showSaved, setShowSaved] = useState(false);
  const [allNotes, setAllNotes] = useState([]);

  // Load all notes
  useEffect(() => {
    const notes = getAllNotesForDisplay();
    setAllNotes(notes);
  }, [notesData]);

  // Check if we have a selection (single date or range)
  const hasSelection = startDate !== null;
  const isRangeSelection = startDate && endDate && !isSameDay(startDate, endDate);

  const handleAddNote = () => {
    if (!noteText.trim() || !startDate) return;

    if (isRangeSelection) {
      // Add range note
      addRangeNote(startDate, endDate, noteText.trim(), 'purple');
    } else {
      // Add single date note
      addSingleDateNote(startDate, noteText.trim(), 'green');
    }

    setNoteText('');
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 2000);
    onNotesUpdate();
    onClearRange();
  };

  const handleDeleteNote = (key) => {
    deleteNote(key);
    onNotesUpdate();
  };

  const handleStartEdit = (note) => {
    setEditingKey(note.key);
    setEditingText(note.text);
  };

  const handleSaveEdit = (key) => {
    if (editingText.trim()) {
      updateNote(key, editingText.trim());
      setEditingKey(null);
      setEditingText('');
      onNotesUpdate();
    }
  };

  const handleCancelEdit = () => {
    setEditingKey(null);
    setEditingText('');
  };

  return (
    <div className="rounded-xl p-6 shadow-xl border border-border transition-colors duration-300 bg-card">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <StickyNote className="w-5 h-5 text-[var(--primary)]" />
            <h3 className="font-bold text-[var(--foreground)]">
              Notes & Events
            </h3>
          </div>
        </div>

        {/* Add Note Section */}
        {hasSelection && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-lg border border-border bg-[var(--muted)]"
          >
            <p className="text-xs font-medium mb-3 text-[var(--muted-foreground)]">
              {isRangeSelection 
                ? `📅 Range: ${formatDate(startDate)} → ${formatDate(endDate)}`
                : `📍 Date: ${formatDate(startDate)}`
              }
            </p>

            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="✍️ Add a note, event, or reminder..."
              className="w-full h-24 p-3 rounded-lg resize-none focus:outline-none focus:ring-2 text-sm transition-colors duration-300 bg-card border border-border text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] focus:ring-[var(--primary)]"
            />

            <div className="flex gap-2 mt-3">
              <button
                onClick={handleAddNote}
                disabled={!noteText.trim()}
                className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-bold text-sm transition-all duration-200 ${
                  noteText.trim()
                    ? 'bg-[var(--primary)] hover:bg-[var(--secondary)] text-[var(--primary-foreground)] shadow-lg hover:scale-[1.02]'
                    : 'bg-[var(--muted)] text-[var(--muted-foreground)] cursor-not-allowed'
                }`}
              >
                {showSaved ? (
                  <>
                    <Check className="w-4 h-4" />
                    Saved!
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    Add Note
                  </>
                )}
              </button>

              <button
                onClick={onClearRange}
                className="px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 bg-[var(--muted)] hover:bg-[var(--selected-range)] text-[var(--foreground)]"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        )}

        {/* All Notes List */}
        <div>
          <h4 className="text-sm font-bold mb-3 text-[var(--foreground)]">
            All Notes ({allNotes.length})
          </h4>

          <div className="space-y-2 max-h-80 overflow-y-auto">
            <AnimatePresence mode="popLayout">
              {allNotes.length === 0 ? (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm text-center py-8 text-[var(--muted-foreground)]"
                >
                  No notes yet. Click a date to add one! 📝
                </motion.p>
              ) : (
                allNotes.map((note) => (
                  <motion.div
                    key={note.key}
                    layout
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className={`p-3 rounded-lg border transition-all duration-200 ${
                      theme === 'dark'
                        ? note.type === 'single'
                          ? 'bg-[#042f1f] border-[#166534] hover:bg-[#0b4229] text-[#d1fae5]'
                          : 'bg-[#1f1b4e] border-[#7c3aed] hover:bg-[#3f3c75] text-[#e0d7ff]'
                        : note.type === 'single'
                          ? 'bg-emerald-50 border-emerald-200 hover:bg-emerald-100 text-emerald-900'
                          : 'bg-purple-50 border-purple-200 hover:bg-purple-100 text-purple-900'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs">
                            {note.type === 'single' ? '📝' : '📅'}
                          </span>
                          <span className={`text-xs font-semibold ${
                            theme === 'dark'
                              ? note.type === 'single' ? 'text-emerald-300' : 'text-purple-300'
                              : note.type === 'single' ? 'text-emerald-700' : 'text-purple-700'
                          }`}>
                            {note.type === 'single'
                              ? formatDate(note.date)
                              : `${formatDate(note.startDate)} → ${formatDate(note.endDate)}`
                            }
                          </span>
                        </div>

                        {editingKey === note.key ? (
                          <div className="space-y-2">
                            <textarea
                              value={editingText}
                              onChange={(e) => setEditingText(e.target.value)}
                              className="w-full p-2 rounded text-sm border-2 transition-colors duration-300 bg-card border-border text-[var(--foreground)]"
                              rows={2}
                            />
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleSaveEdit(note.key)}
                                className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 rounded text-xs font-medium transition-colors bg-[var(--primary)] hover:bg-[var(--secondary)] text-[var(--primary-foreground)]"
                              >
                                <Check className="w-3 h-3" />
                                Save
                              </button>
                              <button
                                onClick={handleCancelEdit}
                                className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 rounded text-xs font-medium transition-colors bg-[var(--muted)] hover:bg-[var(--selected-range)] text-[var(--foreground)]"
                              >
                                <X className="w-3 h-3" />
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <p className="text-sm text-[var(--foreground)]">
                            {note.text}
                          </p>
                        )}
                      </div>

                      {editingKey !== note.key && (
                        <div className="flex gap-1">
                          <button
                            onClick={() => handleStartEdit(note)}
                            className="p-1.5 rounded hover:scale-110 transition-all bg-[var(--muted)] hover:bg-[var(--selected-range)] text-[var(--foreground)]"
                            aria-label="Edit note"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteNote(note.key)}
                            className="p-1.5 rounded hover:scale-110 transition-all bg-[var(--muted)] hover:bg-[var(--selected-range)] text-[var(--foreground)]"
                            aria-label="Delete note"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Color Legend */}
        <div className="p-3 rounded-lg bg-[var(--muted)] text-xs space-y-1">
          <p className="font-bold mb-2 text-[var(--foreground)]">
            Color Legend:
          </p>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-[var(--muted-foreground)]">Single Date</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-purple-500" />
              <span className="text-[var(--muted-foreground)]">Date Range</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-orange-500" />
              <span className="text-[var(--muted-foreground)]">Holiday</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[var(--secondary)]" />
              <span className="text-[var(--muted-foreground)]">Today</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

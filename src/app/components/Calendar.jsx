import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Header } from './Header';
import { CalendarGrid } from './CalendarGrid';
import { Notes } from './Notes';
import { SwipeWrapper } from './SwipeWrapper';
import { getNextMonth, getPreviousMonth, isSameDay, getMonthName } from '../../utils/dateHelpers';
import { getImageForMonth } from '../../utils/imageMap';
import { ImageWithFallback } from './ui/ImageWithFallback';
import { useTheme } from '../../contexts/ThemeContext';
import { getAllNotesForDisplay } from '../../utils/notesStorage';

/**
 * Main Calendar component - wall calendar with date range selection
 * ✨ ENHANCED: Full notes system, dark mode, past date selection enabled
 * ✨ NEW: Multiple color states for different note types
 * ✨ NEW: Edit/delete functionality for notes
 */
export function Calendar() {
  const { theme } = useTheme();
  const today = new Date();
  
  // 🎯 STRUCTURED STATE MANAGEMENT
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [selectedStartDate, setSelectedStartDate] = useState(null);
  const [selectedEndDate, setSelectedEndDate] = useState(null);
  const [direction, setDirection] = useState(0);
  const [heroImage, setHeroImage] = useState(getImageForMonth(today.getMonth()));
  const [notesData, setNotesData] = useState({});
  const [refreshNotes, setRefreshNotes] = useState(0);

  // 🔧 Create unique key for animation reset
  const monthKey = `${year}-${month}`;

  // ✨ Update hero image when month changes
  useEffect(() => {
    setHeroImage(getImageForMonth(month));
  }, [month]);

  // 🔄 Refresh notes data when needed
  useEffect(() => {
    const notes = getAllNotesForDisplay();
    const notesMap = {};
    notes.forEach(note => {
      notesMap[note.key] = note;
    });
    setNotesData(notesMap);
  }, [refreshNotes]);

  const handlePrevMonth = () => {
    const { year: newYear, month: newMonth } = getPreviousMonth(year, month);
    setYear(newYear);
    setMonth(newMonth);
    setDirection(-1);
  };

  const handleNextMonth = () => {
    const { year: newYear, month: newMonth } = getNextMonth(year, month);
    setYear(newYear);
    setMonth(newMonth);
    setDirection(1);
  };

  const handleSwipe = (swipeDirection) => {
    if (swipeDirection === 'next') {
      handleNextMonth();
    } else if (swipeDirection === 'prev') {
      handlePrevMonth();
    }
  };

  const handleMonthYearChange = (newYear, newMonth) => {
    const currentDate = new Date(year, month, 1);
    const newDate = new Date(newYear, newMonth, 1);
    const isForward = newDate > currentDate;
    
    setYear(newYear);
    setMonth(newMonth);
    setDirection(isForward ? 1 : -1);
  };

  const handleDateClick = (date) => {
    if (!selectedStartDate || (selectedStartDate && selectedEndDate)) {
      // Start new selection
      setSelectedStartDate(date);
      setSelectedEndDate(null);
    } else if (selectedStartDate && !selectedEndDate) {
      // Set end date
      if (isSameDay(date, selectedStartDate)) {
        // Clicking the same date - reset
        setSelectedStartDate(null);
        setSelectedEndDate(null);
      } else {
        setSelectedEndDate(date);
      }
    }
  };

  const handleClearRange = () => {
    setSelectedStartDate(null);
    setSelectedEndDate(null);
  };

  // Trigger notes refresh from child components
  const handleNotesUpdate = () => {
    setRefreshNotes(prev => prev + 1);
  };

  return (
    <div className="min-h-screen transition-colors duration-300 bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Wall Calendar Container */}
        <div className="rounded-3xl shadow-2xl overflow-hidden transition-colors duration-300 bg-card border border-border">
          {/* ANIMATED SECTION: Only calendar grid + hero image */}
          <SwipeWrapper 
            monthKey={monthKey} 
            direction={direction} 
            onSwipeComplete={handleSwipe}
          >
            {/* Desktop: Side by side layout, Mobile: Stacked */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 transition-colors duration-300 bg-card">
              {/* Left: Hero Image Section */}
              <div className="relative min-h-[300px] lg:min-h-[600px] overflow-hidden bg-surface dark:bg-[var(--muted)]">
                <motion.div
                  key={heroImage}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ 
                    duration: 0.6,
                    ease: "easeInOut"
                  }}
                  className="w-full h-full"
                >
                  <ImageWithFallback
                    src={heroImage}
                    alt={`Calendar for ${getMonthName(month)} ${year}`}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
                
                {/* Hanging hole - ONLY on mobile */}
                <div className="lg:hidden absolute top-0 left-1/2 -translate-x-1/2 w-16 h-10 bg-gradient-to-b from-gray-800 to-gray-700 rounded-b-xl shadow-2xl z-10">
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-5 h-5 bg-gray-600 rounded-full shadow-inner" />
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-3 h-3 bg-gray-500 rounded-full" />
                </div>

                {/* Month name overlay */}
                <div className="absolute bottom-8 left-8 text-white z-10">
                  <h1 className="text-5xl md:text-6xl font-bold drop-shadow-2xl tracking-tight">
                    {getMonthName(month)}
                  </h1>
                  <p className="text-2xl md:text-3xl font-light drop-shadow-lg mt-2">
                    {year}
                  </p>
                </div>
              </div>

              {/* Right: Calendar Content */}
              <div className="p-6 md:p-8 lg:p-10 transition-colors duration-300 bg-card">
                <Header
                  year={year}
                  month={month}
                  onPrevMonth={handlePrevMonth}
                  onNextMonth={handleNextMonth}
                  onMonthYearChange={handleMonthYearChange}
                />

                <CalendarGrid
                  year={year}
                  month={month}
                  startDate={selectedStartDate}
                  endDate={selectedEndDate}
                  onDateClick={handleDateClick}
                  disablePast={false}
                  notesData={notesData}
                />

                {/* Selection info */}
                {selectedStartDate && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 p-4 rounded-xl border-2 shadow-sm transition-colors duration-300 bg-[var(--selected-range)] border-[var(--primary)] text-[var(--foreground)]"
                  >
                    <p className="text-sm font-semibold">
                      {selectedEndDate 
                        ? `📅 Selected: ${selectedStartDate.toLocaleDateString()} - ${selectedEndDate.toLocaleDateString()}`
                        : `📍 Start: ${selectedStartDate.toLocaleDateString()} (click another date to set end)`
                      }
                    </p>
                  </motion.div>
                )}
              </div>
            </div>
          </SwipeWrapper>

          {/* NOT ANIMATED: Notes Section */}
          <div className="border-t border-border p-6 md:p-8 transition-colors duration-300 bg-card">
            <Notes
              year={year}
              month={month}
              startDate={selectedStartDate}
              endDate={selectedEndDate}
              onClearRange={handleClearRange}
              notesData={notesData}
              onNotesUpdate={handleNotesUpdate}
            />
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-8 text-center text-sm space-y-2 rounded-2xl p-6 shadow-lg border border-border transition-colors duration-300 bg-card text-primary">
          <p className="font-bold text-base text-primary">
            💡 How to use this calendar
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center text-left md:text-center mt-4">
            <div className="flex items-start gap-2">
              <span className="text-xl">📅</span>
              <p className="text-xs">Click any date to add notes</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-xl">📝</span>
              <p className="text-xs">Select ranges for events</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-xl">👆</span>
              <p className="text-xs">Swipe to flip months</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-xl">🌙</span>
              <p className="text-xs">Toggle dark mode</p>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}

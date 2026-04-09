import React from 'react';
import { Calendar } from './components/Calendar.jsx';
import { ThemeProvider } from '../contexts/ThemeContext.jsx';
import { ThemeToggle } from './components/ThemeToggle.jsx';

export default function App() {
  return (
    <ThemeProvider>
      <div className="w-full min-h-screen">
        <ThemeToggle />
        <Calendar />
      </div>
    </ThemeProvider>
  );
}
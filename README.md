# Interactive Wall Calendar – React

A polished, interactive wall calendar web app built with React, Tailwind CSS, Framer Motion, and localStorage. Designed to recreate the look and feel of a physical hanging calendar while delivering a modern digital experience for planning, notes, and navigation.

## ✨ Why this project matters
This project solves the gap between static calendar layouts and an engaging, usable planner interface. It blends tactile motion, responsive design, and persistence so users can navigate months, mark holidays, add notes, and manage planning with the confidence of a real paper calendar.

---
## Live Demo
https://wall-calendar-psi-eight.vercel.app/

## 🚀 Features

- 📅 **Interactive Date Selection** — select single dates or full date ranges with clear visual state.
- 📝 **Notes System** — write and save notes for a selected date range or the current month.
- 🎬 **Realistic Page Fold Animation** — month transitions use a convincing 3D page fold effect.
- 🤚 **Swipe Gestures** — intuitive swipe navigation for mobile-friendly month switching.
- 🖼️ **Dynamic Visuals** — calendar imagery updates with each month and weather-inspired mood.
- 🌙 **Dark Mode Support** — built to look great in both light and dark themes.
- 📱 **Responsive Layout** — optimized for desktop and mobile screen sizes.
- 🗓️ **Holiday Markers** — important dates and holidays are highlighted directly on the calendar.
- 💾 **Persistent Storage** — notes and selections save automatically to localStorage.

---

## 🖼️ Screenshots

> Replace these placeholder images with your actual project screenshots.

- **Desktop view**
  <img width="1908" height="843" alt="image" src="https://github.com/user-attachments/assets/7cbf6363-3d70-42ad-a9a4-23935a8e52c6" />
  <img width="1919" height="747" alt="image" src="https://github.com/user-attachments/assets/d16f3fad-676e-44f6-95dc-a9c73a80b601" />
  <img width="1913" height="738" alt="image" src="https://github.com/user-attachments/assets/6573ea9f-323b-4367-a902-af453ac8837c" />

- **Mobile view**
  - <img width="380" height="788" alt="image" src="https://github.com/user-attachments/assets/79a47696-052e-49fd-b8c8-dca6a3e62046" />
    <img width="373" height="784" alt="image" src="https://github.com/user-attachments/assets/907f2e62-d259-4958-9aec-aba2fe070758" />
    <img width="382" height="783" alt="image" src="https://github.com/user-attachments/assets/6d92dc40-67bf-4796-86ee-9d7d8da10152" />
---

## 🛠️ Tech Stack

- React (JavaScript + JSX)
- Tailwind CSS / CSS Modules
- Framer Motion
- localStorage for persistence
- Vite for development and build

---

## ⚙️ Installation

```bash
git clone https://github.com/your-username/interactive-wall-calendar-react.git
cd interactive-wall-calendar-react
npm install
npm run dev
```

Then open the URL shown in your terminal, typically `http://localhost:5173`.

> Note: If you prefer a standard alias, you can create a `start` script in `package.json` and run `npm start`.

---

## 📱 Responsive Design

This calendar is built to adapt across screen sizes:

- Desktop: expanded calendar layout with side-by-side note panel.
- Tablet: compact layout with responsive navigation controls.
- Mobile: stacked views, swipe gestures, and touch-friendly date interactions.
- Dark mode: accessible contrast and visual polish.

The UI maintains usability from large monitors down to small phone screens.

---

## 🎬 Animation & UX Highlights

- Page transition animation mimics a real wall calendar flipping pages.
- Motion is tuned for a smooth, natural feel using Framer Motion springs.
- Swipe gestures provide a tactile experience on touch devices.
- Animated state changes and hover cues keep interaction feedback clear.
- Dynamic visual assets make each month feel unique and elevated.

---

## 🧠 Key Learning / Challenges Solved

- Solved complex animation handling for 3D page fold transitions.
- Implemented gesture detection for reliable mobile month navigation.
- Managed calendar state across month, selected date range, and notes.
- Built persistent storage with localStorage while keeping UI state synced.
- Designed a responsive interface that feels consistent across devices.

---

## 📂 Folder Structure

```text
src/
  app/
    App.jsx
    components/
      Calendar.jsx
      CalendarGrid.jsx
      Day.jsx
      Header.jsx
      Notes.jsx
      SwipeWrapper.jsx
      ThemeToggle.jsx
      ui/
        ImageWithFallback.tsx
  contexts/
    ThemeContext.jsx
  styles/
    fonts.css
    index.css
    tailwind.css
    theme.css
  utils/
    dateHelpers.js
    holidays.js
    imageMap.js
    notesStorage.js
```

---

## 🌟 Future Improvements

- Add keyboard navigation for accessibility.
- Support recurring reminders and task labels.
- Add a full year overview and printable calendar export.
- Sync notes across devices via cloud storage.
- Add custom theme presets and calendar styling options.

---

## 🤝 Contribution

Interested in improving the calendar? Contributions are welcome.

1. Fork the repo
2. Create a feature branch
3. Submit a pull request

For best results, keep changes focused and document any UI or animation updates clearly.

---

## 📌 Summary
This project demonstrates a polished, interactive frontend experience with strong motion design, responsive behavior, and an easy-to-use note system. It’s ideal for showcasing modern React UI skills and thoughtful UX for recruiter reviews.

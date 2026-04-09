import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

/**
 * SwipeWrapper component - handles swipe gestures and page fold animation
 * 🔧 FIXED: Animation now works every time by using unique key
 * 🔧 FIXED: Improved swipe detection with better thresholds
 * 🔧 IMPROVED: Better 3D paper-like animation
 */
export function SwipeWrapper({ children, monthKey, direction, onSwipeComplete }) {
  const [isDragging, setIsDragging] = useState(false);

  // Animation variants for realistic paper fold effect
  const variants = {
    enter: (direction) => ({
      rotateX: direction > 0 ? 90 : -90,
      opacity: 0,
      scale: 0.95,
      transformOrigin: direction > 0 ? 'bottom' : 'top',
      y: direction > 0 ? 30 : -30,
    }),
    center: {
      rotateX: 0,
      opacity: 1,
      scale: 1,
      transformOrigin: 'center',
      y: 0,
    },
    exit: (direction) => ({
      rotateX: direction > 0 ? -90 : 90,
      opacity: 0,
      scale: 0.95,
      transformOrigin: direction > 0 ? 'top' : 'bottom',
      y: direction > 0 ? -30 : 30,
    }),
  };

  return (
    <div style={{ perspective: '1200px' }} className="relative">
      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.div
          key={monthKey}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            rotateX: { 
              type: 'spring', 
              stiffness: 180, 
              damping: 28,
              duration: 0.6
            },
            opacity: { duration: 0.4 },
            scale: { duration: 0.4 },
            y: { duration: 0.4 }
          }}
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={0.12}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={(e, { offset, velocity }) => {
            setIsDragging(false);
            
            // 🔧 Vertical swipe detection - UP = next, DOWN = prev
            const swipeThreshold = 60;
            const swipeVelocityThreshold = 400;

            if (
              Math.abs(offset.y) > swipeThreshold ||
              Math.abs(velocity.y) > swipeVelocityThreshold
            ) {
              // Negative offset/velocity = swipe UP = NEXT month
              if (offset.y < -swipeThreshold || velocity.y < -swipeVelocityThreshold) {
                onSwipeComplete('next');
              } 
              // Positive offset/velocity = swipe DOWN = PREV month
              else if (offset.y > swipeThreshold || velocity.y > swipeVelocityThreshold) {
                onSwipeComplete('prev');
              }
            }
          }}
          className={`${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          style={{
            boxShadow: isDragging 
              ? '0 30px 60px -15px rgba(0, 0, 0, 0.4)' 
              : '0 15px 35px -10px rgba(0, 0, 0, 0.2)',
          }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
import React, { useRef, useEffect } from 'react';

export default function ScrollContainer({ children, style, className }) {
  const containerRef = useRef(null);
  const dragStartRef = useRef({ x: 0, y: 0, isDragging: false });

  useEffect(() => {
    const ele = containerRef.current;
    if (!ele) return;

    const handleWheel = (e) => {
      // Scroll programmatically based on deltaY
      ele.scrollTop += e.deltaY;
      // Prevent browser default scroll to stop double scroll and page bouncing
      e.preventDefault();
    };

    ele.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      ele.removeEventListener('wheel', handleWheel);
    };
  }, []);

  const handleTouchStart = (e) => {
    const ele = containerRef.current;
    if (!ele) return;

    // Ignore drag scrolling if touching inside inputs, buttons, sliders, links, or selector dropdowns
    const tag = e.target.tagName.toLowerCase();
    const isInteractive = 
      tag === 'input' || 
      tag === 'button' || 
      tag === 'select' || 
      tag === 'textarea' ||
      e.target.closest('button') ||
      e.target.closest('input') ||
      e.target.closest('a');
      
    if (isInteractive) return;

    const touch = e.touches[0];
    const startY = touch.clientY;
    const startX = touch.clientX;
    const scrollTop = ele.scrollTop;

    dragStartRef.current = { x: startX, y: startY, isDragging: false };

    const handleTouchMove = (moveEvent) => {
      const touchMove = moveEvent.touches[0];
      const dy = touchMove.clientY - startY;
      const dx = touchMove.clientX - startX;

      // If dragged more than 5 pixels, flag as dragging
      if (Math.abs(dy) > 5 || Math.abs(dx) > 5) {
        dragStartRef.current.isDragging = true;
      }

      ele.scrollTop = scrollTop - dy;

      if (dragStartRef.current.isDragging) {
        if (moveEvent.cancelable) {
          moveEvent.preventDefault();
        }
      }
    };

    const handleTouchEnd = () => {
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };

    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd);
  };

  const handleMouseDown = (e) => {
    // Only scroll with left mouse click
    if (e.button !== 0) return;

    const ele = containerRef.current;
    if (!ele) return;

    // Check if the click was on the scrollbar itself
    const rect = ele.getBoundingClientRect();
    const isClickOnScrollbar = e.clientX > (rect.left + ele.clientWidth);
    if (isClickOnScrollbar) {
      return; // Let the browser handle native scrollbar interactions
    }
    
    // Ignore drag scrolling if clicking inside inputs, buttons, sliders, links, or selector dropdowns
    const tag = e.target.tagName.toLowerCase();
    const isInteractive = 
      tag === 'input' || 
      tag === 'button' || 
      tag === 'select' || 
      tag === 'textarea' ||
      e.target.closest('button') ||
      e.target.closest('input') ||
      e.target.closest('a');
      
    if (isInteractive) return;

    e.preventDefault(); // Prevent text selection and image dragging
    ele.style.cursor = 'grabbing';
    ele.style.userSelect = 'none';

    const startY = e.clientY;
    const startX = e.clientX;
    const scrollTop = ele.scrollTop;

    dragStartRef.current = { x: startX, y: startY, isDragging: false };

    const handleMouseMove = (moveEvent) => {
      const dy = moveEvent.clientY - startY;
      const dx = moveEvent.clientX - startX;

      // If dragged more than 5 pixels in either direction, flag as dragging
      if (Math.abs(dy) > 5 || Math.abs(dx) > 5) {
        dragStartRef.current.isDragging = true;
      }

      ele.scrollTop = scrollTop - dy;
    };

    const handleMouseUp = () => {
      if (ele) {
        ele.style.cursor = 'grab';
        ele.style.removeProperty('user-select');
      }
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);

      // If we were dragging, prevent subsequent click events from triggering on child items
      if (dragStartRef.current.isDragging) {
        const preventClick = (clickEvent) => {
          clickEvent.stopPropagation();
          clickEvent.preventDefault();
          document.removeEventListener('click', preventClick, true);
        };
        document.addEventListener('click', preventClick, true);
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onTouchStart={handleTouchStart}
      className={className}
      style={{
        flex: 1,
        overflowY: 'auto',
        overflowX: 'hidden',
        cursor: 'grab',
        scrollbarWidth: 'thin',
        scrollbarColor: 'rgba(91, 127, 255, 0.3) transparent',
        ...style
      }}
    >
      {children}
    </div>
  );
}



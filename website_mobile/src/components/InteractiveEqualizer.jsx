import React, { useRef, useMemo, useState, useEffect } from 'react';

// Custom DualWave brand icon for the knob center
const DualWaveIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path
      d="M1.5 6C3 3 4.5 9 6 6C7.5 3 9 9 10.5 6"
      stroke="var(--teal)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M1.5 8C3 5 4.5 11 6 8C7.5 5 9 11 10.5 8"
      stroke="var(--teal)"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity="0.5"
    />
  </svg>
);

export default function InteractiveEqualizer({ values, onChange }) {
  const containerRef = useRef(null);
  const [activeBandIndex, setActiveBandIndex] = useState(null);

  // Dimensions constants
  const containerWidth = 336;
  const containerHeight = 220;
  
  const graphHeight = 150; 
  const paddingTop = 20;   
  const paddingBottom = 150; 
  
  const leftMargin = 32;
  const rightMargin = 16;
  const graphWidth = containerWidth - leftMargin - rightMargin;
  
  // Calculate X coordinates for the 8 bands
  const bandXCoords = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => {
      return leftMargin + i * (graphWidth / 7);
    });
  }, [leftMargin, graphWidth]);

  // Frequency labels corresponding to the 8 bands
  const frequencies = ['32', '64', '125', '250', '1K', '2K', '4K', '15K'];

  // Map slider value (0 to 100) to Y coordinate (20 to 150)
  const getYForValue = (val) => {
    const range = paddingBottom - paddingTop;
    return paddingBottom - (val / 100) * range;
  };

  // Map Y coordinate (20 to 150) to slider value (0 to 100)
  const getValueForY = (y) => {
    const range = paddingBottom - paddingTop;
    const clampedY = Math.max(paddingTop, Math.min(paddingBottom, y));
    return ((paddingBottom - clampedY) / range) * 100;
  };

  // Current Y coordinates for all 8 bands
  const bandYCoords = useMemo(() => {
    return values.map(val => getYForValue(val));
  }, [values]);

  // Coordinates of control points for drawing the curve
  const points = useMemo(() => {
    return bandXCoords.map((x, i) => ({ x, y: bandYCoords[i] }));
  }, [bandXCoords, bandYCoords]);

  // Generate straight line SVG path connecting all points (linear interpolation)
  const curvePath = useMemo(() => {
    if (points.length === 0) return '';
    let path = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      path += ` L ${points[i].x} ${points[i].y}`;
    }
    return path;
  }, [points]);

  // Generate SVG path for the filled gradient area under the line
  const fillPath = useMemo(() => {
    if (points.length === 0) return '';
    const startX = points[0].x;
    const endX = points[points.length - 1].x;
    
    let path = `M ${startX} ${paddingBottom}`;
    for (let i = 0; i < points.length; i++) {
      path += ` L ${points[i].x} ${points[i].y}`;
    }
    path += ` L ${endX} ${paddingBottom} Z`;
    
    return path;
  }, [points]);

  // Handle drag math
  const handleDrag = (clientY) => {
    if (activeBandIndex === null || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relativeY = clientY - rect.top;
    
    // Scale coordinate if container is scaled visually
    const scaleY = containerHeight / rect.height;
    const virtualY = relativeY * scaleY;
    
    const newVal = Math.round(getValueForY(virtualY));
    onChange(activeBandIndex, newVal);
  };

  // Add window mouse move / touch move listeners to allow dragging outside the bounds smoothly
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (activeBandIndex !== null) {
        handleDrag(e.clientY);
      }
    };

    const handleMouseUp = () => {
      setActiveBandIndex(null);
    };

    const handleTouchMove = (e) => {
      if (activeBandIndex !== null && e.touches[0]) {
        handleDrag(e.touches[0].clientY);
      }
    };

    if (activeBandIndex !== null) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove, { passive: false });
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [activeBandIndex]);

  return (
    <div
      ref={containerRef}
      style={{
        width: '336px',
        height: '220px',
        margin: '0 auto 25px auto',
        backgroundColor: 'rgba(255, 255, 255, 0.65)',
        borderRadius: '20px',
        border: '1px solid rgba(255, 255, 255, 0.8)',
        position: 'relative',
        boxShadow: '0px 6px 12px rgba(0, 0, 0, 0.02)',
        overflow: 'hidden',
        touchAction: 'none'
      }}
    >
      {/* SVG Canvas */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        <svg width={containerWidth} height={containerHeight} style={{ display: 'block' }}>
          <defs>
            <linearGradient id="cyanFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--teal)" stopOpacity="0.45" />
              <stop offset="100%" stopColor="var(--teal)" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal Reference Grid Lines */}
          {/* +6 dB line */}
          <line
            x1={leftMargin}
            y1={20}
            x2={containerWidth - rightMargin}
            y2={20}
            stroke="#E4E7EC"
            strokeWidth="1"
            strokeDasharray="4, 4"
          />
          {/* 0 dB line */}
          <line
            x1={leftMargin}
            y1={85}
            x2={containerWidth - rightMargin}
            y2={85}
            stroke="#E4E7EC"
            strokeWidth="1"
            strokeDasharray="4, 4"
          />
          {/* -6 dB line */}
          <line
            x1={leftMargin}
            y1={150}
            x2={containerWidth - rightMargin}
            y2={150}
            stroke="#E4E7EC"
            strokeWidth="1"
            strokeDasharray="4, 4"
          />

          {/* Vertical Grid Lines for each band */}
          {bandXCoords.map((x, idx) => (
            <line
              key={`vline-${idx}`}
              x1={x}
              y1={20}
              x2={x}
              y2={150}
              stroke="#E4E7EC"
              strokeWidth="1"
              strokeDasharray="3, 3"
            />
          ))}

          {/* Faded Gradient Fill below the curve */}
          <path d={fillPath} fill="url(#cyanFade)" />

          {/* Spline curve stroke */}
          {/* Outer glowing path */}
          <path
            d={curvePath}
            fill="none"
            stroke="var(--teal)"
            strokeWidth="5"
            opacity="0.3"
            strokeLinecap="round"
          />
          {/* Inner solid path */}
          <path
            d={curvePath}
            fill="none"
            stroke="var(--teal)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Y Axis Reference Labels (Left side) */}
      <div style={{ position: 'absolute', left: '8px', top: 0, bottom: '50px', width: '25px', pointerEvents: 'none' }}>
        <span style={{ position: 'absolute', top: '12px', width: '100%', fontSize: '9px', fontWeight: '500', color: 'var(--text-light)', textAlign: 'right' }}>+6</span>
        <span style={{ position: 'absolute', top: '77px', width: '100%', fontSize: '9px', fontWeight: '500', color: 'var(--text-light)', textAlign: 'right' }}>0</span>
        <span style={{ position: 'absolute', top: '142px', width: '100%', fontSize: '9px', fontWeight: '500', color: 'var(--text-light)', textAlign: 'right' }}>-6</span>
      </div>

      {/* Frequency Labels (Bottom side) */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: '12px', height: '20px', pointerEvents: 'none' }}>
        {frequencies.map((freq, idx) => {
          const x = bandXCoords[idx];
          return (
            <span
              key={`freq-${idx}`}
              style={{
                position: 'absolute',
                width: '30px',
                textAlign: 'center',
                fontFamily: 'var(--font-inter)',
                fontSize: '9px',
                fontWeight: '500',
                color: 'var(--text-light)',
                left: `${x - 15}px`
              }}
            >
              {freq}
            </span>
          );
        })}
      </div>

      {/* Interactive Columns & Knobs overlay */}
      {bandXCoords.map((x, idx) => {
        const y = bandYCoords[idx];
        const knobSize = 26;
        
        return (
          <div
            key={`col-${idx}`}
            style={{
              position: 'absolute',
              left: `${x - 20}px`,
              width: '40px',
              top: 0,
              height: '170px',
              cursor: 'ns-resize',
              zIndex: 10,
              touchAction: 'none'
            }}
            onMouseDown={(e) => {
              e.preventDefault();
              setActiveBandIndex(idx);
            }}
            onTouchStart={(e) => {
              setActiveBandIndex(idx);
            }}
          >
            {/* Visual Knob */}
            <div
              style={{
                position: 'absolute',
                width: `${knobSize}px`,
                height: `${knobSize}px`,
                borderRadius: '50%',
                backgroundColor: '#FFFFFF',
                border: '0.5px solid #E4E7EC',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                left: `${20 - knobSize / 2}px`,
                top: `${y - knobSize / 2}px`,
                boxShadow: '0px 3px 5px rgba(91, 127, 255, 0.35)',
                pointerEvents: 'none'
              }}
            >
              <DualWaveIcon />
            </div>
          </div>
        );
      })}
    </div>
  );
}

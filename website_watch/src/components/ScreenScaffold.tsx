import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { colors } from '../theme';

interface ScreenScaffoldProps {
  title: string;
  children?: React.ReactNode;
}

export default function ScreenScaffold({ title, children }: ScreenScaffoldProps) {
  const navigate = useNavigate();
  const [time, setTime] = useState(() => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{
      width: '100%',
      minHeight: '100%',
      height: '100%',
      backgroundColor: 'transparent',
      position: 'relative',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Top bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '18px 10px 0 10px',
        height: '48px',
        position: 'relative',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        <button
          onClick={() => navigate(-1)} // Pops the back stack
          style={{
            position: 'absolute',
            left: '10px',
            top: '18px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '4px',
            width: '30px',
            height: '30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 2L2 8L8 14" stroke={colors.accentBorderColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        
        <span style={{
          color: colors.titleColor,
          fontSize: '14px', // Adjusted slightly for web readability
          fontWeight: 'bold',
          fontFamily: 'sans-serif'
        }}>
          {title}
        </span>

        <span style={{
          position: 'absolute',
          right: '15px',
          top: '24px',
          color: 'white',
          fontSize: '14px',
          fontWeight: 'bold',
          fontFamily: 'sans-serif'
        }}>
          {time}
        </span>
      </div>

      {/* Screen Content */}
      <div style={{ flex: 1, position: 'relative', minHeight: 0 }}>
        {children}
      </div>
    </div>
  );
}
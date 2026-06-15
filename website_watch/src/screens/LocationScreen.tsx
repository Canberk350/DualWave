import { useState } from 'react';
import ScreenScaffold from '../components/ScreenScaffold';
import { colors } from '../theme';
import { useApp } from '../context/AppContext';
import '../App.css';

export default function LocationScreen() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPlayPressed, setIsPlayPressed] = useState(false);
  const [isDirPressed, setIsDirPressed] = useState(false);
  const { t } = useApp();
  const buttonWidth = '248px';

  return (
    <ScreenScaffold title={t('location.title')}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: '10px',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        {/* Concentric radar rings animation */}
        <div className="ripple-container">
          <div className="ripple-circle ripple-1"></div>
          <div className="ripple-circle ripple-2"></div>
          <div className="ripple-circle ripple-3"></div>
          <img
            src="/headphone_blue.png"
            alt="Headphones"
            style={{
              width: '115px',
              height: '90px',
              objectFit: 'contain',
              zIndex: 5,
              position: 'relative'
            }}
          />
        </div>

        {/* Searching... Status text */}
        <span style={{
          color: colors.accentBorderColor,
          fontSize: '15px',
          fontWeight: '500',
          fontFamily: 'sans-serif',
          marginTop: '6px',
          marginBottom: '14px',
          letterSpacing: '0.4px'
        }}>
          {t('location.searching')}
        </span>

        {/* Buttons List */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          width: buttonWidth
        }}>
          {/* Play Sound Button */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            onMouseDown={() => setIsPlayPressed(true)}
            onMouseUp={() => setIsPlayPressed(false)}
            onMouseLeave={() => setIsPlayPressed(false)}
            onTouchStart={() => setIsPlayPressed(true)}
            onTouchEnd={() => setIsPlayPressed(false)}
            style={{
              width: buttonWidth,
              height: '68px',
              backgroundColor: isPlayPressed
                ? '#2fb0a0'
                : isPlaying
                  ? colors.accentBorderColor
                  : colors.normalButtonColor,
              borderRadius: '16px',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              padding: '0 16px',
              boxSizing: 'border-box',
              transition: 'all 0.2s ease',
              outline: 'none',
              transform: isPlayPressed ? 'scale(0.97)' : 'scale(1)'
            }}
          >
            {/* Play/Polygon icon */}
            <div style={{
              width: '28px',
              height: '28px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              color: isPlayPressed ? '#0A1020' : isPlaying ? '#0A1020' : colors.accentBorderColor,
              marginRight: '16px'
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <span style={{
                fontFamily: 'sans-serif',
                fontSize: '17px',
                fontWeight: 'bold',
                color: isPlayPressed ? '#0A1020' : isPlaying ? '#0A1020' : colors.textColor,
                textAlign: 'left'
              }}>
                {t('location.playSound')}
              </span>
              <span style={{
                fontSize: '11px',
                color: isPlayPressed ? 'rgba(10, 16, 32, 0.7)' : isPlaying ? 'rgba(10, 16, 32, 0.7)' : colors.subtitleColor,
                textAlign: 'left',
                marginTop: '2px'
              }}>
                {t('location.close')}
              </span>
            </div>
          </button>

          {/* Directions Button */}
          <button
            onClick={() => alert(t('location.alertMessage'))}
            onMouseDown={() => setIsDirPressed(true)}
            onMouseUp={() => setIsDirPressed(false)}
            onMouseLeave={() => setIsDirPressed(false)}
            onTouchStart={() => setIsDirPressed(true)}
            onTouchEnd={() => setIsDirPressed(false)}
            style={{
              width: buttonWidth,
              height: '68px',
              backgroundColor: isDirPressed ? '#2fb0a0' : colors.normalButtonColor,
              borderRadius: '16px',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              padding: '0 16px',
              boxSizing: 'border-box',
              transition: 'all 0.2s ease',
              outline: 'none',
              transform: isDirPressed ? 'scale(0.97)' : 'scale(1)'
            }}
          >
            {/* Walking Person icon */}
            <div style={{
              width: '28px',
              height: '28px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              color: isDirPressed ? '#0A1020' : colors.accentBorderColor,
              marginRight: '16px'
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="4" r="1.5" fill="currentColor" />
                <path d="M12 9.5V13.5L10 18" />
                <path d="M12 13.5L14 17.5" />
                <path d="M9.5 13L11.5 11L13 12.5L15.5 12" />
              </svg>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <span style={{
                fontFamily: 'sans-serif',
                fontSize: '17px',
                fontWeight: 'bold',
                color: isDirPressed ? '#0A1020' : colors.textColor,
                textAlign: 'left'
              }}>
                {t('location.directions')}
              </span>
              <span style={{
                fontSize: '11px',
                color: isDirPressed ? 'rgba(10, 16, 32, 0.7)' : colors.subtitleColor,
                textAlign: 'left',
                marginTop: '2px'
              }}>
                {t('location.directionsSub')}
              </span>
            </div>
          </button>
        </div>
      </div>
    </ScreenScaffold>
  );
}
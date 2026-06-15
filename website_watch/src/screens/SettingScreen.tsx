import { useState } from 'react';
import ScreenScaffold from '../components/ScreenScaffold';
import { colors } from '../theme';
import { useApp } from '../context/AppContext';

export default function SettingScreen() {
  const { t, language, setLanguage, darkMode, setDarkMode, notifications, setNotifications } = useApp();
  const [isLangExpanded, setIsLangExpanded] = useState(false);
  const buttonWidth = '248px';

  // Custom Toggle Switch Component (renders inside the row)
  const renderToggle = (isActive: boolean) => (
    <div style={{
      width: '40px',
      height: '22px',
      backgroundColor: isActive ? colors.accentBorderColor : '#374151',
      borderRadius: '11px',
      position: 'relative',
      transition: 'background-color 0.2s',
      flexShrink: 0
    }}>
      <div style={{
        width: '16px',
        height: '16px',
        backgroundColor: isActive ? '#0A1020' : '#ffffff',
        borderRadius: '50%',
        position: 'absolute',
        top: '3px',
        left: isActive ? '21px' : '3px',
        transition: 'left 0.2s'
      }} />
    </div>
  );

  return (
    <ScreenScaffold title={t('settings.title')}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: '45px',
        width: '100%',
        boxSizing: 'border-box',
        overflowY: 'auto',
        paddingBottom: '20px'
      }}>
        <div style={{ width: buttonWidth, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          
          {/* Dark Mode Row */}
          <div
            onClick={() => setDarkMode(!darkMode)}
            style={{
              width: '100%',
              height: '68px',
              backgroundColor: colors.normalButtonColor,
              borderRadius: '16px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 16px',
              boxSizing: 'border-box',
              userSelect: 'none'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center' }}>
              {/* Moon SVG Icon */}
              <div style={{ color: colors.accentBorderColor, marginRight: '14px', display: 'flex' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              </div>
              <span style={{
                fontFamily: 'sans-serif',
                fontSize: '17px',
                fontWeight: 'bold',
                color: colors.textColor
              }}>
                {t('settings.darkMode')}
              </span>
            </div>
            {renderToggle(darkMode)}
          </div>

          {/* Notifications Row */}
          <div
            onClick={() => setNotifications(!notifications)}
            style={{
              width: '100%',
              height: '68px',
              backgroundColor: colors.normalButtonColor,
              borderRadius: '16px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 16px',
              boxSizing: 'border-box',
              userSelect: 'none'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center' }}>
              {/* Notification SVG Icon */}
              <div style={{ color: colors.accentBorderColor, marginRight: '14px', display: 'flex' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="17" cy="7" r="1.5" fill="currentColor" />
                  <path d="M7 10h6M7 14h8" />
                </svg>
              </div>
              <span style={{
                fontFamily: 'sans-serif',
                fontSize: '17px',
                fontWeight: 'bold',
                color: colors.textColor
              }}>
                {t('settings.notifications')}
              </span>
            </div>
            {renderToggle(notifications)}
          </div>

          {/* Language Row */}
          <div
            onClick={() => setIsLangExpanded(!isLangExpanded)}
            style={{
              width: '100%',
              height: '68px',
              backgroundColor: colors.normalButtonColor,
              borderRadius: '16px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 16px',
              boxSizing: 'border-box',
              userSelect: 'none'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center' }}>
              {/* Globe SVG Icon */}
              <div style={{ color: colors.accentBorderColor, marginRight: '14px', display: 'flex' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <span style={{
                  fontFamily: 'sans-serif',
                  fontSize: '17px',
                  fontWeight: 'bold',
                  color: colors.textColor
                }}>
                  {t('settings.language')}
                </span>
                <span style={{
                  fontSize: '11px',
                  color: colors.subtitleColor,
                  marginTop: '2px'
                }}>
                  {language === 'tr' ? 'Türkçe' : 'English'}
                </span>
              </div>
            </div>
            {/* Expand Arrow Indicator */}
            <div style={{
              color: colors.subtitleColor,
              display: 'flex',
              transform: isLangExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s'
            }}>
              <svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 2L8 8L14 2" />
              </svg>
            </div>
          </div>

          {/* Language Expand Sub-Panel */}
          {isLangExpanded && (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              paddingLeft: '12px',
              boxSizing: 'border-box'
            }}>
              {/* English Choice */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLanguage('en');
                }}
                style={{
                  width: 'calc(100% - 12px)',
                  height: '44px',
                  backgroundColor: language === 'en' ? colors.accentBorderColor : colors.normalButtonColor,
                  borderRadius: '10px',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 16px',
                  boxSizing: 'border-box',
                  fontFamily: 'sans-serif',
                  fontSize: '15px',
                  fontWeight: 'bold',
                  color: language === 'en' ? '#0a1020' : colors.textColor,
                  transition: 'all 0.2s'
                }}
              >
                {t('settings.english')}
              </button>

              {/* Turkish Choice */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLanguage('tr');
                }}
                style={{
                  width: 'calc(100% - 12px)',
                  height: '44px',
                  backgroundColor: language === 'tr' ? colors.accentBorderColor : colors.normalButtonColor,
                  borderRadius: '10px',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 16px',
                  boxSizing: 'border-box',
                  fontFamily: 'sans-serif',
                  fontSize: '15px',
                  fontWeight: 'bold',
                  color: language === 'tr' ? '#0a1020' : colors.textColor,
                  transition: 'all 0.2s'
                }}
              >
                {t('settings.turkish')}
              </button>
            </div>
          )}

        </div>
      </div>
    </ScreenScaffold>
  );
}
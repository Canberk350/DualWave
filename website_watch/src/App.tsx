import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { colors } from './theme';

// Import your screens
import HomeScreen from './screens/HomeScreen';
import ModeScreen from './screens/ModeScreen';
import VolumeScreen from './screens/VolumeScreen';
import StatisticScreen from './screens/StatisticScreen';
import LocationScreen from './screens/LocationScreen';
import SettingScreen from './screens/SettingScreen';
import HistoryScreen from './screens/HistoryScreen';

export default function App() {
  const themeVars = {
    '--backgroundColor': '#0a1020',
    '--selectedButtonColor': '#3CF2D2',
    '--normalButtonColor': '#10182b',
    '--accentBorderColor': '#3CF2D2',
    '--titleColor': '#3CF2D2',
    '--textColor': '#ffffff',
    '--subtitleColor': 'rgba(255, 255, 255, 0.6)',
  } as React.CSSProperties;

  return (
    <Router>
      <div style={{
        width: '100vw',
        height: '100vh',
        background: 'radial-gradient(circle at top, #1f2c44 0%, #0b1220 55%, #05070d 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        fontFamily: 'sans-serif',
        position: 'relative'
      }}>
        <div style={{
          position: 'relative',
          width: '360px',
          height: '428px',
          background: '#1b2334',
          border: '0.8px solid #2a3446',
          borderRadius: '32px',
          overflow: 'hidden',
          padding: '0',
          margin: '0',
          boxSizing: 'border-box'

        }}>
          <div style={{
            ...themeVars,
            width: '100%',
            height: '100%',
            borderRadius: '24px',
            background: colors.backgroundColor,
            overflow: 'hidden',
            color: colors.textColor,
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{ flex: 1, width: '100%', height: '100%', boxSizing: 'border-box', overflow: 'auto', scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              <Routes>
                <Route path="/" element={<HomeScreen />} />
                <Route path="/mode" element={<ModeScreen />} />
                <Route path="/volume" element={<VolumeScreen />} />
                <Route path="/statistic" element={<StatisticScreen />} />
                <Route path="/location" element={<LocationScreen />} />
                <Route path="/settings" element={<SettingScreen />} />
                <Route path="/history" element={<HistoryScreen />} />
              </Routes>
            </div>

          </div>
        </div>
      </div>
    </Router>
  );
}
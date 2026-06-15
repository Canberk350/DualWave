import React, { useState, useEffect } from 'react';
import { DeviceProvider, useDevice } from './context/DeviceContext';
import CustomDrawerContent from './components/CustomDrawerContent';

// Screen imports
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import RegisterSuccessScreen from './screens/RegisterSuccessScreen';
import ForgotPasswordScreen from './screens/ForgotPasswordScreen';
import KVKKScreen from './screens/KVKKScreen';
import HomeScreen from './screens/HomeScreen';
import DeviceDetailsScreen from './screens/DeviceDetailsScreen';
import NoiseCancellingScreen from './screens/NoiseCancellingScreen';
import EqualizerScreen from './screens/EqualizerScreen';
import FindMyDualWaveScreen from './screens/FindMyDualWaveScreen';
import ButtonSettingsScreen from './screens/ButtonSettingsScreen';
import SettingsScreen from './screens/SettingsScreen';
import ProfileScreen from './screens/ProfileScreen';

// React-icons for status bar and web design
import { FaWifi, FaSignal, FaBatteryThreeQuarters } from 'react-icons/fa6';

function EmulatorScreenRouter() {
  const { currentScreen } = useDevice();

  switch (currentScreen) {
    case 'Login':
      return <LoginScreen />;
    case 'Register':
      return <RegisterScreen />;
    case 'RegisterSuccess':
      return <RegisterSuccessScreen />;
    case 'ForgotPassword':
      return <ForgotPasswordScreen />;
    case 'KVKK':
      return <KVKKScreen />;
    case 'Home':
      return <HomeScreen />;
    case 'DeviceDetails':
      return <DeviceDetailsScreen />;
    case 'NoiseCancelling':
      return <NoiseCancellingScreen />;
    case 'Equalizer':
      return <EqualizerScreen />;
    case 'FindMyEarbuds':
      return <FindMyDualWaveScreen />;
    case 'ButtonSettings':
      return <ButtonSettingsScreen />;
    case 'Settings':
      return <SettingsScreen />;
    case 'Profile':
      return <ProfileScreen />;
    default:
      return <LoginScreen />;
  }
}

function SmartphoneEmulator() {
  const [timeStr, setTimeStr] = useState('14:30');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      let hours = now.getHours();
      let minutes = now.getMinutes();
      // format to hh:mm
      const hh = hours < 10 ? '0' + hours : hours;
      const mm = minutes < 10 ? '0' + minutes : minutes;
      setTimeStr(`${hh}:${mm}`);
    };
    
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="emulator-wrapper">
      <div className="smartphone">
        {/* Notch */}
        <div className="smartphone-notch">
          <div className="notch-camera"></div>
          <div className="notch-speaker"></div>
          <div className="notch-camera" style={{ width: '4px', height: '4px', backgroundColor: '#050811' }}></div>
        </div>

        {/* Screen */}
        <div className="smartphone-screen">
          {/* Status Bar */}
          <div className="status-bar">
            <span>{timeStr}</span>
            <div className="status-right">
              <FaSignal size={12} />
              <FaWifi size={12} />
              <FaBatteryThreeQuarters size={14} />
            </div>
          </div>

          {/* Router Content */}
          <div style={{ flexGrow: 1, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <EmulatorScreenRouter />
            <CustomDrawerContent />
          </div>

          {/* Home Bar */}
          <div className="home-indicator" />
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <DeviceProvider>
      <div 
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          width: '100vw',
          margin: 0,
          padding: '20px',
          boxSizing: 'border-box',
          overflow: 'hidden'
        }}
      >
        <SmartphoneEmulator />
      </div>
    </DeviceProvider>
  );
}

export default App;

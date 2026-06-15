import React, { createContext, useState, useContext } from 'react';

const DeviceContext = createContext();

export function DeviceProvider({ children }) {
  // Device details
  const [deviceName, setDeviceName] = useState('DualWave Emre');
  
  // App authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [firstName, setFirstName] = useState('Emre');
  const [lastName, setLastName] = useState('Kaya');
  const [email, setEmail] = useState('emre@dualwave.com');
  
  // Simulated Navigation Stack (stores history of screens)
  const [screenStack, setScreenStack] = useState(['Login']);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Global settings states
  const [ancMode, setAncMode] = useState('anc'); // 'off' | 'anc' | 'talkthru'
  const [modesEnabled, setModesEnabled] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);
  const [balance, setBalance] = useState(50);
  const [balanceEnabled, setBalanceEnabled] = useState(false);
  
  // Settings Screen States
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [soundQuality, setSoundQuality] = useState('Orta'); // 'Düşük', 'Orta', 'Yüksek'

  // Noise Cancelling (ANC Page) States
  const [activeAncMode, setActiveAncMode] = useState('anc_open'); // 'anc_open' | 'transparency'
  const [ambientLevel, setAmbientLevel] = useState(50);
  const [adaptiveAnc, setAdaptiveAnc] = useState(false);

  // Find My Earbuds States
  const [soundPlaying, setSoundPlaying] = useState(false);

  // Button settings mapping (same as mobile ButtonSettingsScreen)
  const [buttonSettings, setButtonSettings] = useState({
    volumeUp_double: 'Sonraki Şarkı',
    volumeUp_triple: 'Arama Yanıtla',
    volumeUp_long: 'Sesli Asistan',
    volumeDown_double: 'Önceki Şarkı',
    volumeDown_triple: 'Mikrofonu Kapa/Aç',
    volumeDown_long: 'Sesi Kapat',
    anc_double: 'Oynat Duraklat',
    anc_triple: 'Sesli Asistan',
    anc_long: 'Çevresel Sesi Kuvvetlendir',
  });

  // Equalizer states
  const [selectedPreset, setSelectedPreset] = useState('Varsayılan');
  const [selectedProfile, setSelectedProfile] = useState(1);
  const [bassBoostEnabled, setBassBoostEnabled] = useState(true);
  const [bassLevel, setBassLevel] = useState(40);
  const [profileBands, setProfileBands] = useState({
    1: [40, 60, 80, 70, 50, 60, 55, 45], // Pop
    2: [80, 50, 40, 60, 80, 75, 65, 55], // Rock
    3: [30, 50, 70, 50, 40, 45, 55, 60], // Jazz
    4: [50, 50, 50, 50, 50, 50, 50, 50], // Klasik
    5: [90, 70, 50, 60, 85, 80, 70, 60], // Elektronik
    6: [40, 55, 75, 80, 60, 50, 45, 40], // Akustik
    7: [70, 80, 60, 50, 70, 80, 75, 65], // Dans
    8: [30, 40, 50, 75, 85, 80, 70, 60]  // Vokal
  });

  const currentScreen = screenStack[screenStack.length - 1] || 'Login';

  const navigate = (screenName) => {
    // Prevent consecutive identical screens
    if (currentScreen === screenName) return;
    
    // Close drawer on navigation
    setDrawerOpen(false);
    
    setScreenStack((prev) => [...prev, screenName]);
  };

  const goBack = () => {
    if (screenStack.length > 1) {
      setScreenStack((prev) => prev.slice(0, prev.length - 1));
    }
  };

  const resetTo = (screenName) => {
    setDrawerOpen(false);
    setScreenStack([screenName]);
  };

  const toggleDrawer = () => {
    setDrawerOpen((prev) => !prev);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    resetTo('Home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    resetTo('Login');
  };

  return (
    <DeviceContext.Provider
      value={{
        deviceName,
        setDeviceName,
        isLoggedIn,
        setIsLoggedIn,
        profileImage,
        setProfileImage,
        firstName,
        setFirstName,
        lastName,
        setLastName,
        email,
        setEmail,
        currentScreen,
        screenStack,
        navigate,
        goBack,
        resetTo,
        drawerOpen,
        setDrawerOpen,
        toggleDrawer,
        handleLogin,
        handleLogout,

        // Settings variables
        ancMode,
        setAncMode,
        modesEnabled,
        setModesEnabled,
        autoPlay,
        setAutoPlay,
        balance,
        setBalance,
        balanceEnabled,
        setBalanceEnabled,

        // Settings Screen
        notificationsEnabled,
        setNotificationsEnabled,
        soundQuality,
        setSoundQuality,

        // Noise cancelling screen
        activeAncMode,
        setActiveAncMode,
        ambientLevel,
        setAmbientLevel,
        adaptiveAnc,
        setAdaptiveAnc,

        // Finder
        soundPlaying,
        setSoundPlaying,

        // Button Touch config
        buttonSettings,
        setButtonSettings,

        // EQ Settings
        selectedPreset,
        setSelectedPreset,
        selectedProfile,
        setSelectedProfile,
        bassBoostEnabled,
        setBassBoostEnabled,
        bassLevel,
        setBassLevel,
        profileBands,
        setProfileBands,
      }}
    >
      {children}
    </DeviceContext.Provider>
  );
}

export function useDevice() {
  const context = useContext(DeviceContext);
  if (!context) {
    throw new Error('useDevice must be used within a DeviceProvider');
  }
  return context;
}

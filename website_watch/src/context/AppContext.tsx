import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'tr';

interface AppContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  notifications: boolean;
  setNotifications: (val: boolean) => void;
  volume: number;
  setVolume: (val: number) => void;
  t: (key: string) => any;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const translations = {
  en: {
    home: {
      connected: 'Connected',
      battery: 'Battery',
      mode: 'Mode',
      modeSub: 'Anc',
      volume: 'Volume',
      volumeSub: 'Level',
      stats: 'Statistic',
      statsSub: 'Usage info',
      location: 'Location',
      locationSub: 'Find device',
      settings: 'Settings',
      settingsSub: 'Options'
    },
    mode: {
      title: 'Mode',
      ancOpen: 'Anc Open',
      ancDesc: 'Active Noise Cancellation',
      transparency: 'Transparency',
      transpDesc: 'Hear Surroundings'
    },
    volume: {
      title: 'Volume',
      vol: 'VOL'
    },
    stats: {
      title: 'Listening Stats',
      today: 'Today',
      duration: '2h 15m'
    },
    location: {
      title: 'Find My Headphones',
      searching: 'Searching...',
      playSound: 'Play Sound',
      close: 'Close',
      directions: 'Directions',
      directionsSub: '0km',
      alertMessage: "Directions to your Headphones:\n- Walk 150m East\n- Turn right onto the side alley\n- Your headphones are 0.1km away in London."
    },
    settings: {
      title: 'Settings',
      darkMode: 'Dark Mode',
      notifications: 'Notifactions',
      language: 'Language',
      english: 'English',
      turkish: 'Türkçe'
    }
  },
  tr: {
    home: {
      connected: 'Bağlandı',
      battery: 'Pil',
      mode: 'Mod',
      modeSub: 'ANC',
      volume: 'Ses',
      volumeSub: 'Seviye',
      stats: 'İstatistik',
      statsSub: 'Kullanım bilgisi',
      location: 'Konum',
      locationSub: 'Cihazı bul',
      settings: 'Ayarlar',
      settingsSub: 'Seçenekler'
    },
    mode: {
      title: 'Mod',
      ancOpen: 'ANC Açık',
      ancDesc: 'Aktif Gürültü Engelleme',
      transparency: 'Şeffaf Mod',
      transpDesc: 'Dış Sesleri Duy'
    },
    volume: {
      title: 'Ses',
      vol: 'SES'
    },
    stats: {
      title: 'Dinleme İstatistiği',
      today: 'Bugün',
      duration: '2sa 15dk'
    },
    location: {
      title: 'Kulaklığımı Bul',
      searching: 'Aranıyor...',
      playSound: 'Sesi Çal',
      close: 'Yakın',
      directions: 'Yol Tarifi',
      directionsSub: '0km',
      alertMessage: "Kulaklığınıza Yol Tarifi:\n- 150m Doğuya Yürüyün\n- Yan sokağa sağa dönün\n- Kulaklığınız 0.1km uzakta, Londra'da."
    },
    settings: {
      title: 'Ayarlar',
      darkMode: 'Karanlık Mod',
      notifications: 'Bildirimler',
      language: 'Dil Seçeneği',
      english: 'English',
      turkish: 'Türkçe'
    }
  }
};

export function AppContextProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem('language') as Language) || 'en';
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const val = localStorage.getItem('darkMode');
    return val === null ? true : val === 'true'; // default true
  });

  const [notifications, setNotifications] = useState<boolean>(() => {
    const val = localStorage.getItem('notifications');
    return val === null ? true : val === 'true'; // default true
  });

  const [volume, setVolume] = useState<number>(() => {
    const val = localStorage.getItem('volume');
    return val === null ? 50 : Number(val); // default 50%
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('darkMode', String(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('notifications', String(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('volume', String(volume));
  }, [volume]);

  const t = (key: string) => {
    const parts = key.split('.');
    let current: any = translations[language];
    for (const part of parts) {
      if (current[part] === undefined) return key;
      current = current[part];
    }
    return current;
  };

  return (
    <AppContext.Provider value={{
      language,
      setLanguage,
      darkMode,
      setDarkMode,
      notifications,
      setNotifications,
      volume,
      setVolume,
      t
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppContextProvider');
  }
  return context;
}

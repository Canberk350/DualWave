import React, { createContext, useState, useContext } from 'react';

const DeviceContext = createContext();

export function DeviceProvider({ children }) {
  const [deviceName, setDeviceName] = useState('DualWave Emre');

  return (
    <DeviceContext.Provider value={{ deviceName, setDeviceName }}>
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

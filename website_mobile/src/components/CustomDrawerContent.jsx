import React from 'react';
import { useDevice } from '../context/DeviceContext';
import { FaUser, FaHouse, FaGear, FaArrowRightFromBracket } from 'react-icons/fa6';

export default function CustomDrawerContent() {
  const { 
    navigate, 
    drawerOpen, 
    setDrawerOpen, 
    handleLogout, 
    profileImage,
    currentScreen,
    firstName,
    lastName,
    email
  } = useDevice();

  if (!drawerOpen) return null;

  const handleLinkClick = (screenName) => {
    navigate(screenName);
    setDrawerOpen(false);
  };

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1000,
        display: 'flex',
      }}
    >
      {/* Drawer Overlay */}
      <div
        onClick={() => setDrawerOpen(false)}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(28, 35, 64, 0.4)',
          backdropFilter: 'blur(2px)',
          zIndex: 1001,
        }}
      />

      {/* Drawer Content Panel */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '280px',
          height: '100%',
          backgroundColor: '#FFFFFF',
          zIndex: 1002,
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '4px 0px 16px rgba(28, 35, 64, 0.12)',
          borderRight: '1px solid rgba(91, 127, 255, 0.15)',
          animation: 'slideIn 0.3s ease-out',
        }}
      >
        <style>
          {`
            @keyframes slideIn {
              from { transform: translateX(-100%); }
              to { transform: translateX(0); }
            }
          `}
        </style>

        {/* User Profile Header */}
        <div
          onClick={() => handleLinkClick('Profile')}
          style={{
            padding: '44px 24px 20px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              width: '120px',
              height: '120px',
              borderRadius: '60px',
              backgroundColor: '#EEF4FF',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              border: '1.5px solid rgba(91, 127, 255, 0.2)',
              overflow: 'hidden',
              boxShadow: '0px 4px 6px rgba(91, 127, 255, 0.1)',
            }}
          >
            {profileImage ? (
              profileImage.startsWith('linear-gradient') ? (
                <div style={{ width: '100%', height: '100%', background: profileImage, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <FaUser size={44} color="#FFFFFF" />
                </div>
              ) : (
                <img 
                  src={profileImage} 
                  alt="Profile" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              )
            ) : (
              <FaUser size={44} color="var(--primary)" />
            )}
          </div>

          <div style={{ alignItems: 'center', marginTop: '12px', textAlign: 'center' }}>
            <div
              style={{
                fontFamily: 'var(--font-outfit)',
                fontWeight: '600',
                fontSize: '18px',
                color: 'var(--secondary)',
                marginBottom: '4px',
              }}
            >
              {firstName} {lastName}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-outfit)',
                fontWeight: '400',
                fontSize: '12px',
                color: 'var(--text-light)',
              }}
            >
              {email}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: '1px',
            backgroundColor: 'var(--drawer-divider)',
            margin: '0 24px 8px 24px',
          }}
        />

        {/* Navigation Items */}
        <div
          style={{
            flexGrow: 1,
            padding: '8px 12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          {/* Ana Sayfa */}
          <button
            onClick={() => handleLinkClick('Home')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer',
              width: '100%',
              fontSize: '15px',
              fontWeight: '500',
              fontFamily: 'var(--font-outfit)',
              backgroundColor: currentScreen === 'Home' ? '#dbe1f8' : '#FFFFFF',
              color: currentScreen === 'Home' ? 'var(--primary)' : 'var(--secondary)',
              boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.08)',
              transition: 'background-color 0.2s',
            }}
          >
            <FaHouse size={16} />
            <span>Ana Sayfa</span>
          </button>

          {/* Profil */}
          <button
            onClick={() => handleLinkClick('Profile')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer',
              width: '100%',
              fontSize: '15px',
              fontWeight: '500',
              fontFamily: 'var(--font-outfit)',
              backgroundColor: currentScreen === 'Profile' ? '#dbe1f8' : '#FFFFFF',
              color: currentScreen === 'Profile' ? 'var(--primary)' : 'var(--secondary)',
              boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.08)',
              transition: 'background-color 0.2s',
            }}
          >
            <FaUser size={16} />
            <span>Profil</span>
          </button>

          {/* Ayarlar */}
          <button
            onClick={() => handleLinkClick('Settings')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: '12px',
              border: 'none',
              cursor: 'pointer',
              width: '100%',
              fontSize: '15px',
              fontWeight: '500',
              fontFamily: 'var(--font-outfit)',
              backgroundColor: currentScreen === 'Settings' ? '#dbe1f8' : '#FFFFFF',
              color: currentScreen === 'Settings' ? 'var(--primary)' : 'var(--secondary)',
              boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.08)',
              transition: 'background-color 0.2s',
            }}
          >
            <FaGear size={16} />
            <span>Ayarlar</span>
          </button>
        </div>

        {/* Footer with Logout */}
        <div style={{ padding: '0 24px 24px 24px' }}>
          <div
            style={{
              height: '1px',
              backgroundColor: 'var(--drawer-divider)',
              marginBottom: '16px',
            }}
          />
          <button
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              padding: '14px 0',
              borderRadius: '12px',
              border: '1px solid var(--logout-border)',
              backgroundColor: 'var(--logout-bg)',
              color: 'var(--primary)',
              cursor: 'pointer',
              width: '100%',
              fontSize: '15px',
              fontWeight: '600',
              fontFamily: 'var(--font-outfit)',
              transition: 'background-color 0.2s',
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(91, 127, 255, 0.12)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--logout-bg)'}
          >
            <FaArrowRightFromBracket size={16} />
            <span>Çıkış Yap</span>
          </button>
        </div>
      </div>
    </div>
  );
}

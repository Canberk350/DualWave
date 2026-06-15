import React, { useState } from 'react';
import { useDevice } from '../context/DeviceContext';
import { FaChevronRight, FaPlus, FaHeadphones } from 'react-icons/fa6';
import { IoLocationOutline } from 'react-icons/io5';
import ScrollContainer from '../components/ScrollContainer';

export default function HomeScreen() {
  const { navigate, toggleDrawer, deviceName, firstName } = useDevice();
  const [showAlert, setShowAlert] = useState(false);
  const [showTestModal, setShowTestModal] = useState(false);

  const handleAddNewDevice = () => {
    setShowAlert(true);
  };

  const handleTestHeadphone = () => {
    setShowTestModal(true);
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: 'var(--bg-darker)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Wave background image at the bottom */}
      <img
        src="/assets/background/background.png"
        alt="Background Wave"
        style={{
          position: 'absolute',
          bottom: 0,
          left: '-1px',
          width: '100%',
          height: '260px',
          objectFit: 'fill',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />

      <div
        style={{
          flex: 1,
          padding: '0 20px',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginTop: '60px',
            marginBottom: '20px',
            paddingLeft: '4px',
          }}
        >
          <button
            type="button"
            onClick={toggleDrawer}
            style={{
              marginRight: '20px',
              width: '36px',
              height: '36px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: 0
            }}
          >
            <img
              src="/assets/icons/drawer_icon.png"
              alt="Menu"
              style={{ width: '24px', height: '24px', objectFit: 'contain' }}
            />
          </button>
          <h1
            style={{
              fontFamily: 'var(--font-inter)',
              fontSize: '24px',
              color: 'var(--secondary)',
              fontWeight: '700',
              lineHeight: '29px',
              margin: 0,
            }}
          >
            Cihazlarım
          </h1>
        </div>

        {/* Scroll content */}
        <ScrollContainer style={{ paddingBottom: '40px' }}>

          <div style={{ display: 'flex', flexDirection: 'column', width: '300px', margin: '0 auto' }}>
            
            {/* Greeting */}
            <div
              style={{
                fontFamily: 'var(--font-inter)',
                fontSize: '20px',
                fontWeight: '400',
                color: 'var(--text-light)',
                lineHeight: '24px',
                alignSelf: 'flex-start',
                marginLeft: '12px',
                marginBottom: '15px',
              }}
            >
              Merhaba {firstName}
            </div>

            {/* Main Device Card */}
            <div
              onClick={() => navigate('DeviceDetails')}
              style={{
                width: '300px',
                height: '310px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                alignSelf: 'center',
                padding: '16px',
                marginBottom: '32px',
                boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)', // Prominent Card Shadow
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxSizing: 'border-box',
                transition: 'transform 0.2s',
                overflow: 'hidden', // Clips overflowing blue blur
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              {/* Image Container with Blue Blur */}
              <div
                style={{
                  width: '100%',
                  height: '150px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  position: 'relative',
                  overflow: 'visible', // Allows blur to bleed beyond this container's bounds
                }}
              >
                {/* Blue Blur */}
                <img
                  src="/assets/blue_blur.png"
                  alt="Blue Blur"
                  style={{
                    position: 'absolute',
                    width: '130%',
                    height: '120%',
                    left: '-15%',
                    objectFit: 'stretch',
                    pointerEvents: 'none',
                  }}
                />
                {/* Headphone Image */}
                <img
                  src="/assets/headphone_blue.png"
                  alt="Headphone"
                  style={{
                    width: '162px',
                    height: '150px',
                    objectFit: 'contain',
                    alignSelf: 'center',
                    transform: 'rotate(-0.37deg)',
                    zIndex: 1,
                  }}
                />
              </div>

              {/* Circle Actions Row (Close, Reload, Test) */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', zIndex: 2 }}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    alert('Cihaz kapatıldı.');
                  }}
                  style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0 }}
                >
                  <img
                    src="/assets/buttons/close_button.png"
                    alt="Close"
                    style={{ width: '36px', height: '36px', objectFit: 'contain' }}
                  />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    alert('Cihaz yeniden bağlandı.');
                  }}
                  style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0 }}
                >
                  <img
                    src="/assets/buttons/reload_button.png"
                    alt="Reload"
                    style={{ width: '36px', height: '36px', objectFit: 'contain' }}
                  />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTestHeadphone();
                  }}
                  style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0 }}
                >
                  <img
                    src="/assets/buttons/test_button.png"
                    alt="Test"
                    style={{ width: '36px', height: '36px', objectFit: 'contain' }}
                  />
                </button>
              </div>

              {/* Card info */}
              <div style={{ padding: '0 8px', textAlign: 'left' }}>
                <div
                  style={{
                    fontFamily: 'var(--font-inter)',
                    fontSize: '18px',
                    fontWeight: '500',
                    color: 'var(--secondary)',
                    lineHeight: '24px',
                    marginBottom: '4px',
                  }}
                >
                  {deviceName}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <img
                      src="/assets/icons/connect_icon.png"
                      alt="Connected"
                      style={{ width: '16px', height: '16px', objectFit: 'contain' }}
                    />
                    <span
                      style={{
                        fontFamily: 'var(--font-inter)',
                        fontSize: '16px',
                        fontWeight: '700',
                        color: 'var(--secondary)',
                      }}
                    >
                      Bağlandı
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontFamily: 'var(--font-inter)', fontSize: '16px', fontWeight: '500', color: 'var(--text-light)' }}>%80</span>
                    <img
                      src="/assets/icons/battery_icon.png"
                      alt="Battery"
                      style={{ width: '30px', height: '18px', objectFit: 'contain' }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Find my Earbuds Card */}
            <div
              onClick={() => navigate('FindMyEarbuds')}
              style={{
                width: '300px',
                height: '64px',
                backgroundColor: '#FFFFFF',
                border: '1px solid var(--border-accent)',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 16px',
                marginBottom: '20px',
                boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)', // Prominent Card Shadow
                cursor: 'pointer',
                boxSizing: 'border-box',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <IoLocationOutline size={22} color="var(--primary)" />
                <span
                  style={{
                    fontFamily: 'var(--font-inter)',
                    fontSize: '18px',
                    fontWeight: '400',
                    color: 'var(--text-light)',
                  }}
                >
                  Kulaklığımı Bul
                </span>
              </div>
              <FaChevronRight size={14} color="var(--text-light)" />
            </div>

            {/* Add New Device Card */}
            <div
              onClick={handleAddNewDevice}
              style={{
                width: '300px',
                height: '64px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                padding: '0 16px',
                marginBottom: '20px',
                cursor: 'pointer',
                boxSizing: 'border-box',
                gap: '12px',
                boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)', // Prominent Card Shadow
              }}
            >
              <FaPlus size={20} color="var(--primary)" />
              <span
                style={{
                  fontFamily: 'var(--font-inter)',
                  fontSize: '18px',
                  fontWeight: '400',
                  color: 'var(--text-light)',
                }}
              >
                Yeni Cihaz Ekle
              </span>
            </div>

          </div>
        </ScrollContainer>
      </div>

      {/* Replicated alert modal for adding new device */}
      {showAlert && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(28, 35, 64, 0.6)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
          }}
        >
          <div
            style={{
              width: '80%',
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              padding: '24px',
              boxShadow: '0px 10px 15px rgba(0,0,0,0.2)',
              textAlign: 'center',
            }}
          >
            <h3 style={{ margin: '0 0 10px 0', fontFamily: 'var(--font-inter)', color: 'var(--secondary)', fontSize: '18px', fontWeight: '700' }}>Yeni Cihaz Ekle</h3>
            <p style={{ margin: '0 0 20px 0', fontFamily: 'var(--font-inter)', color: '#4B5563', fontSize: '13px', lineHeight: '18px' }}>
              Yeni bir cihaz eklemek için sistem Bluetooth ayarlarına yönlendirileceksiniz. Lütfen kulaklığınızı eşleştirin.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => setShowAlert(false)}
                style={{
                  flex: 1,
                  height: '40px',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: '#F3F4F6',
                  color: '#4B5563',
                  fontWeight: '600',
                  cursor: 'pointer',
                }}
              >
                İptal
              </button>
              <button
                onClick={() => {
                  setShowAlert(false);
                  alert('Bluetooth ayarları simüle edildi. Eşleştirme modunu açabilirsiniz.');
                }}
                style={{
                  flex: 1,
                  height: '40px',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: 'var(--primary)',
                  color: '#FFFFFF',
                  fontWeight: '600',
                  cursor: 'pointer',
                }}
              >
                Ayarlara Git
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Headphone Testing Modal */}
      {showTestModal && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(28, 35, 64, 0.6)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
          }}
        >
          <div
            style={{
              width: '80%',
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              padding: '24px',
              position: 'relative',
              boxShadow: '0px 10px 15px rgba(0,0,0,0.2)',
              textAlign: 'center',
              boxSizing: 'border-box'
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setShowTestModal(false)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                backgroundColor: '#F3F4F6',
                border: 'none',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                cursor: 'pointer',
                color: 'var(--secondary)'
              }}
            >
              <FaPlus style={{ transform: 'rotate(45deg)' }} size={14} />
            </button>

            <div
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '40px',
                backgroundColor: '#EEF4FF',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                margin: '0 auto 20px auto',
              }}
            >
              <FaHeadphones size={40} color="var(--primary)" />
            </div>
            
            <h3 style={{ margin: '0 0 10px 0', fontFamily: 'var(--font-inter)', color: 'var(--secondary)', fontSize: '18px', fontWeight: '700' }}>Kulaklık Testi</h3>
            <p style={{ margin: '0 0 20px 0', fontFamily: 'var(--font-inter)', color: '#4B5563', fontSize: '13px', lineHeight: '18px' }}>
              Kulaklığınızın ses kanalları ve bağlantı kalitesi test ediliyor. Lütfen bekleyin...
            </p>
            <button
              onClick={() => setShowTestModal(false)}
              style={{
                width: '100%',
                height: '40px',
                borderRadius: '10px',
                border: 'none',
                backgroundColor: 'var(--primary)',
                color: '#FFFFFF',
                fontWeight: '600',
                cursor: 'pointer',
              }}
            >
              Kapat
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

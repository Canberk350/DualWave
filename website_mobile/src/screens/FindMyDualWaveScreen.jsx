import React from 'react';
import { useDevice } from '../context/DeviceContext';
import { FaChevronLeft } from 'react-icons/fa6';
import { IoLocationOutline, IoVolumeMuteOutline, IoVolumeHighOutline, IoNavigateOutline } from 'react-icons/io5';
import ScrollContainer from '../components/ScrollContainer';

export default function FindMyDualWaveScreen() {
  const { 
    goBack,
    deviceName,
    soundPlaying,
    setSoundPlaying
  } = useDevice();

  const handleOpenMap = () => {
    const lat = 38.3188; // Gülbahçe, Urla Coordinates
    const lng = 26.6384;
    const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    window.open(url, '_blank');
  };

  const handleFindDirection = () => {
    if (window.confirm('Kulaklığınızın son konumuna yön tarifi başlatılsın mı?')) {
      handleOpenMap();
    }
  };

  // Waveform bars height
  const waveHeights = [4, 12, 22, 14, 8, 16, 24, 18, 10, 6, 12, 18, 14];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: 'var(--bg-darker)',
        position: 'relative',
        overflow: 'hidden',
        minHeight: 0,
      }}
    >
      {/* Wave background image at the bottom */}
      <img
        src="/assets/background/background.png"
        alt="Background Wave"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '260px',
          objectFit: 'cover',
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
          minHeight: 0,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginTop: '45px',
            marginBottom: '15px',
            paddingLeft: '4px',
          }}
        >
          <button
            type="button"
            onClick={goBack}
            style={{
              width: '36px',
              height: '36px',
              backgroundColor: 'transparent',
              border: 'none',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
              marginRight: '24px',
              padding: 0
            }}
          >
            <img
              src="/assets/icons/return_icon.png"
              alt="Back"
              style={{ width: '24px', height: '24px', objectFit: 'contain' }}
            />
          </button>
          <h1
            style={{
              fontFamily: 'var(--font-inter)',
              fontSize: '24px',
              color: 'var(--secondary)',
              fontWeight: '700',
              margin: 0,
              lineHeight: '29px',
            }}
          >
            Kulaklığımı Bul
          </h1>
        </div>

        {/* Subheader Status Area */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '300px', margin: '10px auto 20px auto', boxSizing: 'border-box' }}>
          <span style={{ fontFamily: 'var(--font-inter)', fontSize: '15px', fontWeight: '700', color: 'var(--secondary)', whiteSpace: 'nowrap' }}>
            {deviceName}
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <img
                src="/assets/icons/connect_icon.png"
                alt="Connected"
                style={{ width: '12px', height: '12px', objectFit: 'contain' }}
              />
              <span style={{ fontFamily: 'var(--font-inter)', fontSize: '12px', fontWeight: '500', color: 'var(--secondary)', whiteSpace: 'nowrap' }}>Bağlandı</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontFamily: 'var(--font-inter)', fontSize: '12px', fontWeight: '500', color: 'var(--text-light)', whiteSpace: 'nowrap' }}>%80</span>
              <img
                src="/assets/icons/battery_icon.png"
                alt="Battery"
                style={{ width: '22px', height: '12px', objectFit: 'contain' }}
              />
            </div>
          </div>
        </div>

        {/* Scrollable Container */}
        <ScrollContainer style={{ paddingBottom: '15px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', width: '300px', margin: '0 auto' }}>
            
            {/* Map Card */}
            <div
              onClick={handleFindDirection}
              style={{
                width: '300px',
                height: '210px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: '20px',
                boxShadow: '0px 8px 10px rgba(0, 0, 0, 0.45)', // Deeper shadow
                cursor: 'pointer',
                boxSizing: 'border-box',
                overflow: 'hidden' // overflow: hidden to clip map image corners
              }}
            >
              <img
                src="/assets/location.png"
                alt="Map"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            </div>

            {/* Sound Status Card */}
            <div
              style={{
                width: '300px',
                height: '56px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingLeft: '18px',
                paddingRight: '18px',
                marginBottom: '10px',
                boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)', // Prominent Card Shadow
                boxSizing: 'border-box'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '30px', height: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <img
                    src="/assets/anc_icon.png"
                    alt="ANC"
                    style={{ width: '22px', height: '22px', tintColor: '#5B75E1', objectFit: 'contain' }}
                  />
                </div>
                <span style={{ fontFamily: 'var(--font-inter)', fontSize: '15px', fontWeight: '500', color: 'var(--text-light)' }}>
                  {soundPlaying ? 'Ses Çalınıyor' : 'Ses Durduruldu'}
                </span>
              </div>

              {/* Audio Waveform Visualization */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '2px', height: '30px' }}>
                <style>
                  {`
                    @keyframes waveGlow {
                      0%, 100% { transform: scaleY(1); }
                      50% { transform: scaleY(0.4); }
                    }
                  `}
                </style>
                {waveHeights.map((h, idx) => (
                  <div
                    key={`wave-${idx}`}
                    style={{
                      width: '2px',
                      borderRadius: '1px',
                      height: soundPlaying ? `${h}px` : '2px',
                      backgroundColor: soundPlaying ? 'var(--teal)' : '#CBD5E1',
                      transformOrigin: 'bottom',
                      animation: soundPlaying ? `waveGlow 1.2s ease-in-out infinite ${idx * 0.08}s` : 'none',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Last Known Location Card */}
            <div
              style={{
                width: '300px',
                height: '56px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingLeft: '14px',
                paddingRight: '14px',
                marginBottom: '10px',
                boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)', // Prominent Card Shadow
                boxSizing: 'border-box'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '30px', height: '30px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#5B75E1' }}>
                  <IoLocationOutline size={24} />
                </div>
                <span style={{ fontFamily: 'var(--font-inter)', fontSize: '14px', fontWeight: '500', color: 'var(--text-light)', whiteSpace: 'nowrap', flexShrink: 0 }}>
                  Son Bilinen Konum
                </span>
              </div>

              <button
                type="button"
                onClick={handleOpenMap}
                style={{
                  border: 'none',
                  background: 'none',
                  color: 'var(--primary)',
                  fontFamily: 'var(--font-inter)',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  flexShrink: 0
                }}
              >
                Haritada Gör
              </button>
            </div>

            {/* Bottom Action Grid */}
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '300px', margin: '20px auto 0 auto' }}>
              
              {/* Sessiz Button */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setSoundPlaying(false)}
                  style={{
                    width: '76px',
                    height: '62px',
                    borderRadius: '16px',
                    border: '1px solid #FFFFFF',
                    backgroundColor: !soundPlaying ? '#CEFCF4' : '#FFFFFF',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    cursor: 'pointer',
                    boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)',
                    color: !soundPlaying ? 'var(--secondary)' : '#4B5563',
                    transition: 'all 0.2s'
                  }}
                >
                  <IoVolumeMuteOutline size={24} />
                </button>
                <span style={{ fontFamily: 'var(--font-inter)', fontSize: '13px', color: 'var(--secondary)' }}>Sessiz</span>
              </div>

              {/* Ses Çal Button */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setSoundPlaying(true)}
                  style={{
                    width: '76px',
                    height: '62px',
                    borderRadius: '16px',
                    border: soundPlaying ? '1px solid var(--teal)' : '1px solid #FFFFFF',
                    backgroundColor: soundPlaying ? '#CEFCF4' : '#FFFFFF',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    cursor: 'pointer',
                    boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)',
                    color: soundPlaying ? 'var(--secondary)' : '#4B5563',
                    transition: 'all 0.2s'
                  }}
                >
                  <IoVolumeHighOutline size={24} />
                </button>
                <span style={{ fontFamily: 'var(--font-inter)', fontSize: '13px', color: 'var(--secondary)' }}>Ses Çal</span>
              </div>

              {/* Yön Bul Button */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                <button
                  type="button"
                  onClick={handleFindDirection}
                  style={{
                    width: '76px',
                    height: '62px',
                    borderRadius: '16px',
                    border: '1px solid #FFFFFF',
                    backgroundColor: '#FFFFFF',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    cursor: 'pointer',
                    boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)',
                    color: 'var(--secondary)'
                  }}
                >
                  <IoNavigateOutline size={24} />
                </button>
                <span style={{ fontFamily: 'var(--font-inter)', fontSize: '13px', color: 'var(--secondary)' }}>Yön Bul</span>
              </div>

            </div>

          </div>
        </ScrollContainer>
      </div>
    </div>
  );
}

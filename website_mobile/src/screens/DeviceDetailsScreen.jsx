import React, { useState } from 'react';
import { useDevice } from '../context/DeviceContext';
import CustomSwitch from '../components/CustomSwitch';
import ScrollContainer from '../components/ScrollContainer';
import {
  FaHeadphones,
  FaChevronRight,
  FaWaveSquare,
  FaSlash,
  FaPodcast,
  FaPlus
} from 'react-icons/fa6';

export default function DeviceDetailsScreen() {
  const {
    deviceName,
    setDeviceName,
    navigate,
    goBack,
    ancMode,
    setAncMode,
    modesEnabled,
    setModesEnabled,
    autoPlay,
    setAutoPlay,
    balance,
    setBalance,
    balanceEnabled,
    setBalanceEnabled
  } = useDevice();

  const [isNameModalVisible, setIsNameModalVisible] = useState(false);
  const [tempName, setTempName] = useState(deviceName);
  const [showTestModal, setShowTestModal] = useState(false);

  const handleTestHeadphone = () => {
    setShowTestModal(true);
  };

  const handleSaveName = (e) => {
    e.preventDefault();
    if (tempName.trim()) {
      setDeviceName(tempName.trim());
    }
    setIsNameModalVisible(false);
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
          height: '200px',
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
            marginTop: '60px',
            marginBottom: '20px',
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
            DualWave
          </h1>
        </div>

        {/* Scroll Content */}
        <ScrollContainer style={{ paddingBottom: '40px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', width: '300px', margin: '0 auto' }}>

            {/* Top Device Card */}
            <div
              style={{
                width: '300px',
                height: '310px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                alignSelf: 'center',
                padding: '16px',
                marginBottom: '20px',
                boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxSizing: 'border-box',
                overflow: 'hidden',
                position: 'relative'
              }}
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
                  overflow: 'visible',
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

              {/* Circle Actions Row */}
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

              {/* Bottom Info Section */}
              <div style={{ width: '100%', padding: '0 8px', textAlign: 'left' }}>
                {/* Headphone Name Edit Row */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span style={{ fontFamily: 'var(--font-inter)', fontSize: '18px', fontWeight: '700', color: 'var(--secondary)' }}>
                    {deviceName}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setTempName(deviceName);
                      setIsNameModalVisible(true);
                    }}
                    style={{ border: 'none', background: 'none', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center' }}
                  >
                    <img
                      src="/assets/icons/rename_icon.png"
                      alt="Rename"
                      style={{ width: '16px', height: '16px', objectFit: 'contain' }}
                    />
                  </button>
                </div>

                {/* Status Dot & Battery */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginTop: '4px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <img
                      src="/assets/icons/connect_icon.png"
                      alt="Connected"
                      style={{ width: '16px', height: '16px', objectFit: 'contain' }}
                    />
                    <span style={{ fontFamily: 'var(--font-inter)', fontSize: '16px', fontWeight: '700', color: 'var(--secondary)' }}>Bağlandı</span>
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

            {/* Modes Card */}
            <div
              style={{
                width: '300px',
                height: '174px',
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(91, 117, 225, 0.22)',
                borderRadius: '8px',
                alignSelf: 'center',
                padding: '16px 20px 12px 20px',
                marginBottom: '20px',
                boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)',
                display: 'flex',
                flexDirection: 'column',
                boxSizing: 'border-box'
              }}
            >
              <div
                onClick={() => navigate('NoiseCancelling')}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '16px',
                  cursor: 'pointer'
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-inter)',
                    fontSize: '20px',
                    fontWeight: '700',
                    color: '#98A2B3',
                    lineHeight: '24px'
                  }}
                >
                  Modlar
                </span>
                <FaChevronRight size={14} color="#98A2B3" />
              </div>

              {/* Modes Row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', width: '100%' }}>

                {/* ANC Kapalı */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                  <button
                    type="button"
                    onClick={() => setAncMode('off')}
                    style={{
                      width: '76px',
                      height: '72px',
                      backgroundColor: ancMode === 'off' ? '#E8FEFA' : '#FFFFFF',
                      border: ancMode === 'off' ? '1.5px solid var(--teal)' : '1px solid rgba(91, 117, 225, 0.22)',
                      borderRadius: '8px',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      cursor: 'pointer',
                      padding: 0
                    }}
                  >
                    <div style={{ position: 'relative', width: '24px', height: '24px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                      <img
                        src="/assets/icons/anc_icon.png"
                        alt="ANC Kapalı"
                        style={{ width: '24px', height: '24px', objectFit: 'contain' }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          width: '28px',
                          height: '2px',
                          backgroundColor: '#5a75e1',
                          transform: 'rotate(-45deg)'
                        }}
                      />
                    </div>
                  </button>
                  <span style={{ fontFamily: 'var(--font-inter)', fontSize: '10px', fontWeight: '700', color: '#98A2B3', lineHeight: '12px', textAlign: 'center' }}>
                    ANC Kapalı
                  </span>
                </div>

                {/* ANC Açık */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                  <button
                    type="button"
                    onClick={() => setAncMode('anc')}
                    style={{
                      width: '76px',
                      height: '72px',
                      backgroundColor: ancMode === 'anc' ? '#E8FEFA' : '#FFFFFF',
                      border: ancMode === 'anc' ? '1.5px solid var(--teal)' : '1px solid rgba(91, 117, 225, 0.22)',
                      borderRadius: '8px',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      cursor: 'pointer',
                      padding: 0
                    }}
                  >
                    <img
                      src="/assets/icons/anc_icon.png"
                      alt="ANC Açık"
                      style={{ width: '24px', height: '24px', objectFit: 'contain' }}
                    />
                  </button>
                  <span style={{ fontFamily: 'var(--font-inter)', fontSize: '10px', fontWeight: '700', color: '#98A2B3', lineHeight: '12px', textAlign: 'center' }}>
                    ANC Açık
                  </span>
                </div>

                {/* Şeffaf Mod */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                  <button
                    type="button"
                    onClick={() => setAncMode('talkthru')}
                    style={{
                      width: '76px',
                      height: '72px',
                      backgroundColor: ancMode === 'talkthru' ? '#E8FEFA' : '#FFFFFF',
                      border: ancMode === 'talkthru' ? '1.5px solid var(--teal)' : '1px solid rgba(91, 117, 225, 0.22)',
                      borderRadius: '8px',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      cursor: 'pointer',
                      padding: 0
                    }}
                  >
                    <img
                      src="/assets/icons/transparency_icon.png"
                      alt="Şeffaf Mod"
                      style={{ width: '31px', height: '29px', objectFit: 'contain' }}
                    />
                  </button>
                  <span style={{ fontFamily: 'var(--font-inter)', fontSize: '10px', fontWeight: '700', color: '#98A2B3', lineHeight: '12px', textAlign: 'center' }}>
                    Şeffaf Mod
                  </span>
                </div>

              </div>
            </div>

            {/* Equalizer Card */}
            <div
              onClick={() => navigate('Equalizer')}
              style={{
                width: '300px',
                height: '228px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                alignSelf: 'center',
                padding: '16px',
                boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)',
                cursor: 'pointer',
                boxSizing: 'border-box',
                marginBottom: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <span style={{ fontFamily: 'var(--font-inter)', fontSize: '20px', color: 'var(--text-light)' }}>Ekolayzer</span>
                <FaChevronRight size={14} color="var(--secondary)" />
              </div>
              <img
                src="/assets/equalizer.png"
                alt="Equalizer Graph"
                style={{
                  width: '280px',
                  height: '160px',
                  objectFit: 'contain',
                  alignSelf: 'center',
                  marginTop: '-10px'
                }}
              />
            </div>

            {/* Key Settings Card */}
            <div
              onClick={() => navigate('ButtonSettings')}
              style={{
                width: '300px',
                height: '55px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                alignSelf: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 16px',
                boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)',
                cursor: 'pointer',
                boxSizing: 'border-box',
                marginTop: '10px',
                marginBottom: '20px'
              }}
            >
              <span style={{ fontFamily: 'var(--font-inter)', fontSize: '20px', color: 'var(--text-light)' }}>Tuş Ayarları</span>
              <FaChevronRight size={14} color="var(--secondary)" />
            </div>

            {/* Auto Play & Pause Card */}
            <div
              style={{
                width: '300px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                alignSelf: 'center',
                padding: '16px',
                marginBottom: '20px',
                boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)',
                boxSizing: 'border-box',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <span style={{ fontFamily: 'var(--font-inter)', fontSize: '18px', color: 'var(--text-light)' }}>Otomatik Oynat & Duraklat</span>
              <CustomSwitch value={autoPlay} onValueChange={setAutoPlay} />
            </div>

            {/* Balance Card */}
            <div
              style={{
                width: '300px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                alignSelf: 'center',
                padding: '16px',
                marginBottom: '20px',
                boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <span style={{ fontFamily: 'var(--font-inter)', fontSize: '18px', color: 'var(--text-light)' }}>Sol / Sağ Denge</span>
                <CustomSwitch value={balanceEnabled} onValueChange={setBalanceEnabled} />
              </div>

              {/* Slider Row */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginTop: '10px', width: '100%', opacity: balanceEnabled ? 1 : 0.5 }}>
                <span style={{ fontFamily: 'var(--font-inter)', fontSize: '16px', fontWeight: '500', color: 'var(--text-light)' }}>L</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  disabled={!balanceEnabled}
                  value={balance}
                  onChange={(e) => setBalance(Number(e.target.value))}
                  style={{
                    flex: 1,
                    height: '24px',
                    accentColor: 'var(--primary)',
                    cursor: balanceEnabled ? 'pointer' : 'not-allowed',
                    outline: 'none',
                    background: 'transparent'
                  }}
                />
                <span style={{ fontFamily: 'var(--font-inter)', fontSize: '16px', fontWeight: '500', color: 'var(--text-light)' }}>R</span>
              </div>
            </div>

          </div>
        </ScrollContainer>
      </div>

      {/* Edit Name Modal Overlay */}
      {isNameModalVisible && (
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
              width: '85%',
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              padding: '24px',
              boxShadow: '0px 10px 15px rgba(0, 0, 0, 0.2)',
              boxSizing: 'border-box'
            }}
          >
            <h3 style={{ margin: '0 0 6px 0', fontFamily: 'var(--font-inter)', fontSize: '20px', fontWeight: '700', color: 'var(--secondary)', textAlign: 'left' }}>Kulaklık Adını Değiştir</h3>
            <p style={{ margin: '0 0 20px 0', fontFamily: 'var(--font-inter)', fontSize: '13px', color: 'var(--text-light)', textAlign: 'left', lineHeight: '18px' }}>
              Kulaklığınız için yeni bir isim girin.
            </p>

            <form onSubmit={handleSaveName}>
              <input
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                autoFocus
                placeholder="Kulaklık Adı"
                style={{
                  width: '100%',
                  height: '50px',
                  border: '1px solid #E5E7EB',
                  borderRadius: '12px',
                  paddingLeft: '16px',
                  paddingRight: '16px',
                  fontSize: '16px',
                  color: 'var(--secondary)',
                  fontFamily: 'var(--font-inter)',
                  marginBottom: '24px',
                  backgroundColor: '#F9FAFB',
                  outline: 'none',
                  paddingLeft: '16px',
                  boxSizing: 'border-box'
                }}
              />

              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  type="button"
                  onClick={() => setIsNameModalVisible(false)}
                  style={{
                    flex: 1,
                    height: '48px',
                    borderRadius: '12px',
                    border: 'none',
                    backgroundColor: '#F3F4F6',
                    color: '#4B5563',
                    fontFamily: 'var(--font-inter)',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  İptal
                </button>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    height: '48px',
                    borderRadius: '12px',
                    border: 'none',
                    backgroundColor: 'var(--primary)',
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-inter)',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Kaydet
                </button>
              </div>
            </form>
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

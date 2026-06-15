import React, { useState } from 'react';
import { useDevice } from '../context/DeviceContext';
import { FaChevronLeft, FaChevronDown, FaChevronUp, FaFingerprint, FaXmark, FaCheck, FaChevronRight } from 'react-icons/fa6';
import ScrollContainer from '../components/ScrollContainer';

export default function ButtonSettingsScreen() {
  const { goBack, buttonSettings, setButtonSettings } = useDevice();

  // Dropdown states
  const [expanded, setExpanded] = useState({
    volumeUp: false,
    volumeDown: false,
    anc: false,
  });

  // Modal control
  const [modalVisible, setModalVisible] = useState(false);
  const [activeKey, setActiveKey] = useState(null); 

  const availableFunctions = [
    'Sonraki Şarkı',
    'Önceki Şarkı',
    'Oynat Duraklat',
    'Sesi Kapat',
    'Çevresel Sesi Kuvvetlendir',
    'Mikrofonu Kapa/Aç',
    'Arama Yanıtla',
    'Sesli Asistan',
  ];

  const toggleExpand = (key) => {
    setExpanded((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const openSelectionModal = (key) => {
    setActiveKey(key);
    setModalVisible(true);
  };

  const selectFunction = (funcName) => {
    if (activeKey) {
      setButtonSettings((prev) => ({
        ...prev,
        [activeKey]: funcName,
      }));
    }
    setModalVisible(false);
    setActiveKey(null);
  };

  const getActionLabel = (actionKey) => {
    switch (actionKey) {
      case 'double': return 'Çift Tıklama';
      case 'triple': return 'Üçlü Tıklama';
      case 'long': return 'Uzun Basma';
      default: return '';
    }
  };

  // Helper to render dots icon visually
  const renderDotIcon = (type) => {
    if (type === 'double') {
      return (
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '6px',
          border: '1px solid rgba(91, 117, 225, 0.15)',
          backgroundColor: 'rgba(91, 117, 225, 0.05)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '3px',
          flexShrink: 0
        }}>
          <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--primary)' }} />
          <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--primary)' }} />
        </div>
      );
    } else if (type === 'triple') {
      return (
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '6px',
          border: '1px solid rgba(91, 117, 225, 0.15)',
          backgroundColor: 'rgba(91, 117, 225, 0.05)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '3px',
          flexShrink: 0
        }}>
          <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--primary)' }} />
          <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--primary)' }} />
          <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--primary)' }} />
        </div>
      );
    } else {
      return (
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '6px',
          border: '1px solid rgba(91, 117, 225, 0.15)',
          backgroundColor: 'rgba(91, 117, 225, 0.05)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexShrink: 0
        }}>
          <div style={{
            width: '14px',
            height: '2px',
            borderRadius: '1px',
            backgroundColor: 'var(--primary)'
          }} />
        </div>
      );
    }
  };

  const renderExpandedContent = (categoryKey) => {
    const actions = ['double', 'triple', 'long'];
    return (
      <div style={{ marginTop: '18px', borderTop: '1px solid #F3F4F6', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {actions.map((action) => {
          const settingKey = `${categoryKey}_${action}`;
          const currentFunc = buttonSettings[settingKey];
          return (
            <div key={action} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingVertical: '4px' }}>
              {renderDotIcon(action)}

              <div style={{ flex: 1, marginLeft: '14px', textAlign: 'left' }}>
                <span style={{ fontFamily: 'var(--font-inter)', fontSize: '15px', fontWeight: '500', color: 'var(--text-light)' }}>
                  {getActionLabel(action)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => openSelectionModal(settingKey)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: 'rgba(91, 117, 225, 0.08)',
                  borderRadius: '10px',
                  padding: '0 10px',
                  width: '145px',
                  height: '36px',
                  border: 'none',
                  color: 'var(--primary)',
                  cursor: 'pointer',
                  boxSizing: 'border-box'
                }}
              >
                <span style={{ fontFamily: 'var(--font-inter)', fontSize: '11px', fontWeight: '600', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1, textAlign: 'left' }}>
                  {currentFunc}
                </span>
                <FaChevronRight size={8} style={{ marginLeft: '6px' }} />
              </button>
            </div>
          );
        })}
      </div>
    );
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
      {/* Wave background image */}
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
            Tuş Ayarları
          </h1>
        </div>

        {/* Scroll Content */}
        <ScrollContainer style={{ paddingBottom: '40px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', width: '300px', margin: '0 auto' }}>
            
            {/* 1. Ses Açma */}
            <div
              style={{
                width: '100%',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                padding: '14px 16px',
                marginBottom: '16px',
                boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)', // Prominent Card Shadow
                boxSizing: 'border-box'
              }}
            >
              <div
                onClick={() => toggleExpand('volumeUp')}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '36px', cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '6px', border: '1px solid #E1E6F0', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#F9FAFB', color: 'var(--secondary)', fontWeight: '600' }}>
                    +
                  </div>
                  <span style={{ fontFamily: 'var(--font-inter)', fontSize: '18px', fontWeight: '500', color: 'var(--secondary)' }}>Ses Açma</span>
                </div>
                {expanded.volumeUp ? <FaChevronUp size={14} color="#C7C7CC" /> : <FaChevronDown size={14} color="#C7C7CC" />}
              </div>
              {expanded.volumeUp && renderExpandedContent('volumeUp')}
            </div>

            {/* 2. Ses Kısma */}
            <div
              style={{
                width: '100%',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                padding: '14px 16px',
                marginBottom: '16px',
                boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)', // Prominent Card Shadow
                boxSizing: 'border-box'
              }}
            >
              <div
                onClick={() => toggleExpand('volumeDown')}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '36px', cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '6px', border: '1px solid #E1E6F0', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#F9FAFB', color: 'var(--secondary)', fontWeight: '600' }}>
                    -
                  </div>
                  <span style={{ fontFamily: 'var(--font-inter)', fontSize: '18px', fontWeight: '500', color: 'var(--secondary)' }}>Ses Kısma</span>
                </div>
                {expanded.volumeDown ? <FaChevronUp size={14} color="#C7C7CC" /> : <FaChevronDown size={14} color="#C7C7CC" />}
              </div>
              {expanded.volumeDown && renderExpandedContent('volumeDown')}
            </div>

            {/* 3. Gürültü Engelleme */}
            <div
              style={{
                width: '100%',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                padding: '14px 16px',
                marginBottom: '16px',
                boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)', // Prominent Card Shadow
                boxSizing: 'border-box'
              }}
            >
              <div
                onClick={() => toggleExpand('anc')}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '36px', cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '6px', border: '1px solid #E1E6F0', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#F9FAFB' }}>
                    <img
                      src="/assets/icons/anc_icon.png"
                      alt="ANC"
                      style={{ width: '18px', height: '18px', objectFit: 'contain', filter: 'brightness(0) saturate(100%) invert(27%) sepia(70%) saturate(286%) hue-rotate(150deg) brightness(99%) contrast(100%)' }}
                    />
                  </div>
                  <span style={{ fontFamily: 'var(--font-inter)', fontSize: '18px', fontWeight: '500', color: 'var(--secondary)' }}>Gürültü Engelleme</span>
                </div>
                {expanded.anc ? <FaChevronUp size={14} color="#C7C7CC" /> : <FaChevronDown size={14} color="#C7C7CC" />}
              </div>
              {expanded.anc && renderExpandedContent('anc')}
            </div>

          </div>
        </ScrollContainer>
      </div>

      {/* Function Selection Modal */}
      {modalVisible && (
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
              maxHeight: '400px',
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              padding: '24px',
              position: 'relative',
              boxShadow: '0px 10px 15px rgba(0,0,0,0.2)',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setModalVisible(false)}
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
              <FaXmark size={14} />
            </button>

            <h3 style={{ margin: '0 0 6px 0', fontFamily: 'var(--font-inter)', fontSize: '20px', fontWeight: '700', color: 'var(--secondary)', textAlign: 'left' }}>Fonksiyon Seç</h3>
            <p style={{ margin: '0 0 20px 0', fontFamily: 'var(--font-inter)', fontSize: '13px', color: 'var(--text-light)', textAlign: 'left', lineHeight: '18px' }}>
              Seçtiğiniz dokunma hareketine atanacak işlevi belirleyin.
            </p>

            {/* Scrollable list */}
            <ScrollContainer style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {availableFunctions.map((func) => {
                const isSelected = activeKey && buttonSettings[activeKey] === func;
                return (
                  <div
                    key={func}
                    onClick={() => selectFunction(func)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '12px 14px',
                      borderRadius: '12px',
                      backgroundColor: isSelected ? 'rgba(91, 117, 225, 0.05)' : '#F9FAFB',
                      border: isSelected ? '1px solid var(--primary)' : '1px solid #E5E7EB',
                      cursor: 'pointer',
                      boxSizing: 'border-box'
                    }}
                  >
                    <span style={{ fontFamily: 'var(--font-inter)', fontSize: '14px', fontWeight: '600', color: isSelected ? 'var(--primary)' : '#4B5563' }}>
                      {func}
                    </span>
                    {isSelected && <FaCheck size={14} color="var(--primary)" />}
                  </div>
                );
              })}
            </ScrollContainer>
          </div>
        </div>
      )}
    </div>
  );
}

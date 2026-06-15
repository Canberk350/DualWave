import React, { useState } from 'react';
import { useDevice } from '../context/DeviceContext';
import CustomSwitch from '../components/CustomSwitch';
import { FaChevronLeft, FaSliders, FaPodcast, FaCircleInfo, FaXmark, FaCheck } from 'react-icons/fa6';
import ScrollContainer from '../components/ScrollContainer';

export default function NoiseCancellingScreen() {
  const { 
    goBack,
    activeAncMode,
    setActiveAncMode,
    ambientLevel,
    setAmbientLevel,
    adaptiveAnc,
    setAdaptiveAnc
  } = useDevice();

  // Info Modal states
  const [modalVisible, setModalVisible] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', subtitle: '', bullets: [], image: null });

  const modesInfo = {
    anc_closed: {
      title: 'ANC Kapalı',
      subtitle: 'Dengede kal, çevrenle bağlantını koru.',
      bullets: [
        'Gürültüyü dengeli şekilde azaltır',
        'Hem müzik hem çevre sesleri duyulur',
        'Kafe, ofis ve çalışma alanları için ideal'
      ],
      image: '/assets/anc_closed.png'
    },
    anc_open: {
      title: 'ANC Açık',
      subtitle: 'Maksimum odak, minimum gürültü.',
      bullets: [
        'Dış sesleri güçlü şekilde azaltır',
        'İşine ve müziğine odaklanmanı sağlar',
        'Yoğun ve gürültülü ortamlar için ideal'
      ],
      image: '/assets/anc_open.png'
    },
    transparency: {
      title: 'Şeffaf Mod',
      subtitle: 'Çevreni net duy, güvende kal.',
      bullets: [
        'Dış sesleri doğal şekilde içeri alır',
        'Trafik ve anonsları rahatça duyarsın',
        'Yürürken ve dış mekanda kullanım için ideal'
      ],
      image: '/assets/transparent.png'
    }
  };

  const showInfo = (modeKey) => {
    setModalContent(modesInfo[modeKey]);
    setModalVisible(true);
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
            Modlar
          </h1>
        </div>

        {/* Scroll Content */}
        <ScrollContainer style={{ paddingBottom: '40px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', width: '300px', margin: '0 auto' }}>
            
            {/* Central circle layout */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: '10px', marginBottom: '20px' }}>
              <div
                style={{
                  width: '200px',
                  height: '200px',
                  backgroundImage: 'url(/assets/noise_design.png)',
                  backgroundSize: 'contain',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                {activeAncMode === 'anc_open' ? (
                  <img
                    src="/assets/anc_icon.png"
                    alt="ANC"
                    style={{ width: '40px', height: '40px', objectFit: 'contain', filter: 'invert(49%) sepia(87%) saturate(2250%) hue-rotate(215deg) brightness(101%) contrast(101%)', marginBottom: '8px' }}
                  />
                ) : (
                  <img
                    src="/assets/icons/transparency_icon.png"
                    alt="Transparency"
                    style={{ width: '40px', height: '40px', objectFit: 'contain', filter: 'invert(49%) sepia(87%) saturate(2250%) hue-rotate(215deg) brightness(101%) contrast(101%)', marginBottom: '8px' }}
                  />
                )}
                <div style={{ fontFamily: 'var(--font-inter)', fontSize: '22px', fontWeight: '500', color: 'var(--secondary)', textAlign: 'center' }}>
                  {activeAncMode === 'anc_open' ? 'ANC' : 'Şeffaf'}
                </div>
              </div>
            </div>

            {/* Modes Selection Row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 5px', marginBottom: '25px', width: '100%', boxSizing: 'border-box' }}>
              
              {/* ANC Closed (Not Selectable) */}
              <div style={{ position: 'relative', width: '86px', height: '52px' }}>
                <button
                  type="button"
                  disabled
                  style={{
                    position: 'absolute',
                    left: 0,
                    bottom: 0,
                    width: '76px',
                    height: '45px',
                    borderRadius: '8px',
                    border: '1px solid rgba(91, 117, 225, 0.22)',
                    backgroundColor: '#FFFFFF',
                    opacity: 0.5,
                    color: 'var(--text-light)',
                    fontSize: '10px',
                    fontFamily: 'var(--font-inter)',
                    fontWeight: '500',
                    cursor: 'not-allowed'
                  }}
                >
                  ANC Kapalı
                </button>
                <button
                  type="button"
                  onClick={() => showInfo('anc_closed')}
                  style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    border: 'none',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    cursor: 'pointer',
                    boxShadow: '0px 1px 3px rgba(0,0,0,0.1)',
                    color: 'var(--primary)'
                  }}
                >
                  <FaCircleInfo size={11} />
                </button>
              </div>

              {/* ANC Open */}
              <div style={{ position: 'relative', width: '86px', height: '52px' }}>
                <button
                  type="button"
                  onClick={() => setActiveAncMode('anc_open')}
                  style={{
                    position: 'absolute',
                    left: 0,
                    bottom: 0,
                    width: '76px',
                    height: '45px',
                    borderRadius: '8px',
                    border: activeAncMode === 'anc_open' ? '1px solid var(--teal)' : '1px solid rgba(91, 117, 225, 0.22)',
                    backgroundColor: activeAncMode === 'anc_open' ? 'rgba(60, 242, 210, 0.12)' : '#FFFFFF',
                    color: activeAncMode === 'anc_open' ? 'var(--badge-text)' : 'var(--text-light)',
                    fontSize: '10px',
                    fontFamily: 'var(--font-inter)',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}
                >
                  ANC Açık
                </button>
                <button
                  type="button"
                  onClick={() => showInfo('anc_open')}
                  style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    border: 'none',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    cursor: 'pointer',
                    boxShadow: '0px 1px 3px rgba(0,0,0,0.1)',
                    color: 'var(--primary)'
                  }}
                >
                  <FaCircleInfo size={11} />
                </button>
              </div>

              {/* Transparency */}
              <div style={{ position: 'relative', width: '86px', height: '52px' }}>
                <button
                  type="button"
                  onClick={() => setActiveAncMode('transparency')}
                  style={{
                    position: 'absolute',
                    left: 0,
                    bottom: 0,
                    width: '76px',
                    height: '45px',
                    borderRadius: '8px',
                    border: activeAncMode === 'transparency' ? '1px solid var(--teal)' : '1px solid rgba(91, 117, 225, 0.22)',
                    backgroundColor: activeAncMode === 'transparency' ? 'rgba(60, 242, 210, 0.12)' : '#FFFFFF',
                    color: activeAncMode === 'transparency' ? 'var(--badge-text)' : 'var(--text-light)',
                    fontSize: '10px',
                    fontFamily: 'var(--font-inter)',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}
                >
                  Şeffaf
                </button>
                <button
                  type="button"
                  onClick={() => showInfo('transparency')}
                  style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    border: 'none',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    cursor: 'pointer',
                    boxShadow: '0px 1px 3px rgba(0,0,0,0.1)',
                    color: 'var(--primary)'
                  }}
                >
                  <FaCircleInfo size={11} />
                </button>
              </div>

            </div>

            {/* Cards Container */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
              
              {/* Ortam Ses Seviyesi */}
              <div
                style={{
                  width: '300px',
                  height: '72px',
                  backgroundColor: '#FFFFFF',
                  borderRadius: '16px',
                  padding: '12px 16px',
                  boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)',
                  boxSizing: 'border-box',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  textAlign: 'left'
                }}
              >
                <div style={{ fontFamily: 'var(--font-inter)', fontSize: '14px', color: 'var(--text-light)' }}>Ortam Ses Seviyesi</div>
                <div style={{ display: 'flex', alignItems: 'center', height: '25px', width: '100%' }}>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={ambientLevel}
                    onChange={(e) => setAmbientLevel(Number(e.target.value))}
                    style={{
                      width: '100%',
                      height: '24px',
                      accentColor: 'var(--teal)',
                      cursor: 'pointer',
                      outline: 'none',
                      background: 'transparent'
                    }}
                  />
                </div>
              </div>

              {/* Adaptif ANC */}
              <div
                style={{
                  width: '300px',
                  height: '72px',
                  backgroundColor: '#FFFFFF',
                  borderRadius: '16px',
                  paddingLeft: '16px',
                  paddingRight: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)',
                  boxSizing: 'border-box'
                }}
              >
                <span style={{ fontFamily: 'var(--font-inter)', fontSize: '15px', color: 'var(--text-light)' }}>Adaptif Anc</span>
                <CustomSwitch value={adaptiveAnc} onValueChange={setAdaptiveAnc} />
              </div>

            </div>

          </div>
        </ScrollContainer>
      </div>

      {/* Information Detail Modal */}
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
              backgroundColor: '#FFFFFF',
              borderRadius: '24px',
              padding: '24px',
              position: 'relative',
              boxShadow: '0px 10px 15px rgba(0,0,0,0.2)',
              boxSizing: 'border-box'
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

            {/* Mode Illustration */}
            {modalContent.image && (
              <img
                src={modalContent.image}
                alt={modalContent.title}
                style={{
                  width: '100%',
                  height: '140px',
                  objectFit: 'contain',
                  marginBottom: '16px'
                }}
              />
            )}

            {/* Title & Subtitle */}
            <h3 style={{ margin: '0 0 4px 0', fontFamily: 'var(--font-inter)', fontSize: '20px', fontWeight: '700', color: 'var(--secondary)', textAlign: 'left' }}>
              {modalContent.title}
            </h3>
            <p style={{ margin: '0 0 16px 0', fontFamily: 'var(--font-inter)', fontSize: '13px', fontWeight: '600', color: 'var(--primary)', textAlign: 'left', lineHeight: '18px' }}>
              {modalContent.subtitle}
            </p>

            {/* Bullets List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px', textAlign: 'left' }}>
              {modalContent.bullets && modalContent.bullets.map((bullet, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--teal)', marginTop: '6px', flexShrink: 0 }} />
                  <span style={{ fontFamily: 'var(--font-inter)', fontSize: '13px', color: '#4B5563', lineHeight: '18px' }}>{bullet}</span>
                </div>
              ))}
            </div>

            {/* Action CTA */}
            <button
              onClick={() => setModalVisible(false)}
              style={{
                width: '100%',
                backgroundColor: 'var(--primary)',
                border: 'none',
                borderRadius: '16px',
                padding: '14px 0',
                color: '#FFFFFF',
                fontFamily: 'var(--font-inter)',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                boxShadow: '0px 4px 6px rgba(91, 127, 255, 0.3)'
              }}
            >
              Anladım
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

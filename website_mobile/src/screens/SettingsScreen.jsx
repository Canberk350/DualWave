import React, { useState, useEffect } from 'react';
import { useDevice } from '../context/DeviceContext';
import CustomSwitch from '../components/CustomSwitch';
import { FaChevronLeft, FaChevronRight, FaCircleInfo, FaXmark, FaCheck, FaCircleCheck } from 'react-icons/fa6';
import ScrollContainer from '../components/ScrollContainer';

export default function SettingsScreen() {
  const { 
    goBack,
    deviceName,
    notificationsEnabled,
    setNotificationsEnabled,
    soundQuality,
    setSoundQuality
  } = useDevice();

  // Software update state
  const [updateState, setUpdateState] = useState('checking'); 

  // Modal control
  const [activeModal, setActiveModal] = useState(null); // null | 'quality_select' | 'quality_info' | 'manual' | 'about'

  useEffect(() => {
    // Automatically complete update check after 1.2 seconds for realistic emulation
    const timer = setTimeout(() => {
      setUpdateState('updated');
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const selectQuality = (quality) => {
    setSoundQuality(quality);
    setActiveModal(null);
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
            Ayarlar
          </h1>
        </div>

        {/* Scroll Content */}
        <ScrollContainer style={{ paddingBottom: '40px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', width: '300px', margin: '0 auto', textAlign: 'left' }}>
            
            {/* GENEL Section */}
            <div style={{ fontFamily: 'var(--font-inter)', fontSize: '18px', fontWeight: '500', color: 'var(--secondary)', margin: '18px 0 12px 4px' }}>
              Genel
            </div>

            {/* Bildirimler Card */}
            <div
              style={{
                width: '100%',
                height: '55px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingLeft: '16px',
                paddingRight: '16px',
                marginBottom: '16px',
                boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)',
                boxSizing: 'border-box'
              }}
            >
              <span style={{ fontFamily: 'var(--font-inter)', fontSize: '18px', color: 'var(--text-light)' }}>Bildirimler</span>
              <CustomSwitch value={notificationsEnabled} onValueChange={setNotificationsEnabled} />
            </div>

            {/* Ses Kalitesi Card */}
            <div
              onClick={() => setActiveModal('quality_select')}
              style={{
                width: '100%',
                height: '55px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingLeft: '16px',
                paddingRight: '16px',
                marginBottom: '16px',
                boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)',
                boxSizing: 'border-box',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-inter)', fontSize: '18px', color: 'var(--text-light)' }}>Ses Kalitesi</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveModal('quality_info');
                  }}
                  style={{ marginLeft: '8px', border: 'none', background: 'none', color: 'var(--primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '2px' }}
                >
                  <FaCircleInfo size={14} />
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-inter)', fontSize: '16px', fontWeight: '600', color: 'var(--primary)' }}>
                  {soundQuality}
                </span>
                <FaChevronRight size={14} color="#C7C7CC" style={{ marginLeft: '8px' }} />
              </div>
            </div>

            {/* DESTEK Section */}
            <div style={{ fontFamily: 'var(--font-inter)', fontSize: '18px', fontWeight: '500', color: 'var(--secondary)', margin: '33px 0 12px 4px' }}>
              Destek
            </div>

            {/* Kullanım Kılavuzu Card */}
            <div
              onClick={() => setActiveModal('manual')}
              style={{
                width: '100%',
                height: '55px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingLeft: '16px',
                paddingRight: '16px',
                marginBottom: '16px',
                boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)',
                boxSizing: 'border-box',
                cursor: 'pointer'
              }}
            >
              <span style={{ fontFamily: 'var(--font-inter)', fontSize: '18px', color: 'var(--text-light)' }}>Kullanım Kılavuzu</span>
              <FaChevronRight size={14} color="#C7C7CC" />
            </div>

            {/* Yazılım Güncelleme Card */}
            <div
              style={{
                width: '100%',
                height: '55px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingLeft: '16px',
                paddingRight: '16px',
                marginBottom: '16px',
                boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)',
                boxSizing: 'border-box'
              }}
            >
              <span style={{ fontFamily: 'var(--font-inter)', fontSize: '18px', color: 'var(--text-light)' }}>Yazılım Güncelleme</span>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', width: '30px', height: '30px', overflow: 'visible' }}>
                {updateState === 'checking' && (
                  <div style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    border: '2px solid var(--primary)',
                    borderTopColor: 'transparent',
                    animation: 'spin 1s linear infinite',
                    boxSizing: 'border-box'
                  }} />
                )}
                {updateState === 'updated' && (
                  <FaCircleCheck size={20} color="var(--teal)" style={{ display: 'block', flexShrink: 0 }} />
                )}
                <style>
                  {`
                    @keyframes spin {
                      0% { transform: rotate(0deg); }
                      100% { transform: rotate(360deg); }
                    }
                  `}
                </style>
              </div>
            </div>

            {/* Hakkında Card */}
            <div
              onClick={() => setActiveModal('about')}
              style={{
                width: '100%',
                height: '55px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingLeft: '16px',
                paddingRight: '16px',
                marginBottom: '16px',
                boxShadow: '0px 5px 5px rgba(0, 0, 0, 0.3)',
                boxSizing: 'border-box',
                cursor: 'pointer'
              }}
            >
              <span style={{ fontFamily: 'var(--font-inter)', fontSize: '18px', color: 'var(--text-light)' }}>Hakkında</span>
              <FaChevronRight size={14} color="#C7C7CC" />
            </div>

          </div>
        </ScrollContainer>
      </div>

      {/* Dynamic Popups */}
      {activeModal !== null && (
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
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              maxHeight: '450px',
              textAlign: 'left'
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveModal(null)}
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

            {/* SES KALİTESİ SEÇİMİ */}
            {activeModal === 'quality_select' && (
              <div>
                <h3 style={{ margin: '0 0 6px 0', fontFamily: 'var(--font-inter)', fontSize: '20px', fontWeight: '700', color: 'var(--secondary)' }}>Ses Kalitesi Seçimi</h3>
                <p style={{ margin: '0 0 20px 0', fontFamily: 'var(--font-inter)', fontSize: '13px', color: 'var(--text-light)', lineHeight: '18px' }}>İstediğiniz ses çözünürlüğü seviyesini ayarlayın.</p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {['Düşük', 'Orta', 'Yüksek'].map((quality) => {
                    const descriptions = {
                      'Düşük': 'Pil Tasarrufu Modu (Standart Çözünürlük)',
                      'Orta': 'Dengeli Mod (Yüksek Kalite & Dengeli Güç)',
                      'Yüksek': 'Ultra Çözünürlük Modu (Maksimum Güç Tüketimi)'
                    };
                    const isSelected = soundQuality === quality;
                    return (
                      <div
                        key={quality}
                        onClick={() => selectQuality(quality)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          padding: '12px 14px',
                          borderRadius: '12px',
                          backgroundColor: isSelected ? 'rgba(91, 117, 225, 0.05)' : '#F9FAFB',
                          border: isSelected ? '1px solid var(--primary)' : '1px solid #E5E7EB',
                          cursor: 'pointer',
                          boxSizing: 'border-box'
                        }}
                      >
                        <div style={{ flex: 1 }}>
                          <div style={{ fontFamily: 'var(--font-inter)', fontSize: '15px', fontWeight: '600', color: isSelected ? 'var(--primary)' : '#4B5563', marginBottom: '2px' }}>{quality}</div>
                          <div style={{ fontFamily: 'var(--font-inter)', fontSize: '10px', color: 'var(--text-light)' }}>{descriptions[quality]}</div>
                        </div>
                        {isSelected && <FaCheck size={16} color="var(--primary)" />}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* SES KALİTESİ BİLGİ */}
            {activeModal === 'quality_info' && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px', gap: '8px' }}>
                  <FaCircleInfo size={24} color="var(--primary)" />
                  <h3 style={{ margin: 0, fontFamily: 'var(--font-inter)', fontSize: '20px', fontWeight: '700', color: 'var(--secondary)' }}>Ses Kalitesi Bilgisi</h3>
                </div>

                <p style={{ fontFamily: 'var(--font-inter)', fontSize: '13px', color: '#4B5563', lineHeight: '18px', marginBottom: '16px' }}>
                  Ses kalitesi ayarı kulaklığınızın pil tüketimini doğrudan etkiler:
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#FF4D4F', marginTop: '6px', flexShrink: 0 }} />
                    <span style={{ fontFamily: 'var(--font-inter)', fontSize: '13px', color: '#4B5563', lineHeight: '18px' }}>
                      <strong>Yüksek:</strong> En yüksek ses çözünürlüğünü sunar ancak daha fazla işlemci gücü harcadığından pil ömrünü kısaltır.
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--teal)', marginTop: '6px', flexShrink: 0 }} />
                    <span style={{ fontFamily: 'var(--font-inter)', fontSize: '13px', color: '#4B5563', lineHeight: '18px' }}>
                      <strong>Orta:</strong> Hem ses deneyimini hem de pil ömrünü ideal dengede tutar.
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#52C41A', marginTop: '6px', flexShrink: 0 }} />
                    <span style={{ fontFamily: 'var(--font-inter)', fontSize: '13px', color: '#4B5563', lineHeight: '18px' }}>
                      <strong>Düşük:</strong> Ses çözünürlüğünü optimize ederek maksimum düzeyde pil tasarrufu sağlar.
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  style={{
                    width: '100%',
                    backgroundColor: 'var(--primary)',
                    borderRadius: '16px',
                    padding: '14px 0',
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-inter)',
                    fontSize: '16px',
                    fontWeight: '600',
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0px 4px 6px rgba(91, 127, 255, 0.3)'
                  }}
                >
                  Anladım
                </button>
              </div>
            )}

            {/* KULLANIM KILAVUZU */}
            {activeModal === 'manual' && (
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
                <h3 style={{ margin: '0 0 4px 0', fontFamily: 'var(--font-inter)', fontSize: '20px', fontWeight: '700', color: 'var(--secondary)' }}>Kullanım Kılavuzu</h3>
                <p style={{ margin: '0 0 16px 0', fontFamily: 'var(--font-inter)', fontSize: '13px', color: 'var(--text-light)' }}>DualWave Kulaküstü Kulaklık Kullanım Talimatları</p>

                <ScrollContainer style={{ paddingRight: '4px', maxHeight: '280px' }}>
                  <div style={{ fontFamily: 'var(--font-inter)', fontSize: '14px', fontWeight: '700', color: 'var(--secondary)', marginTop: '12px', marginBottom: '4px' }}>1. İlk Kurulum ve Bluetooth Eşleştirme</div>
                  <div style={{ fontFamily: 'var(--font-inter)', fontSize: '13px', color: '#6B7280', lineHeight: '18px', marginBottom: '8px', whiteSpace: 'pre-line' }}>
                    • Kulaklığın sağ gövdesinde bulunan Güç (Power) tuşuna 2 saniye basılı tutarak kulaklığı açın.
                    • İlk kez açıldığında kulaklık otomatik olarak eşleşme moduna girecektir. Manuel olarak eşleşme moduna almak için Güç tuşuna LED göstergesi beyaz/mavi renkte hızlıca yanıp sönene kadar (yaklaşık 5 saniye) basılı tutun.
                    • Mobil cihazınızda Bluetooth ayarlarını açın ve kullanılabilir cihazlar listesinden <strong style={{ color: 'var(--primary)', fontWeight: '700' }}>"{deviceName}"</strong> seçeneğine dokunarak bağlantıyı tamamlayın.
                  </div>

                  <div style={{ fontFamily: 'var(--font-inter)', fontSize: '14px', fontWeight: '700', color: 'var(--secondary)', marginTop: '12px', marginBottom: '4px' }}>2. Gürültü Kontrolü ve ANC Tuşu</div>
                  <div style={{ fontFamily: 'var(--font-inter)', fontSize: '13px', color: '#6B7280', lineHeight: '18px', marginBottom: '8px', whiteSpace: 'pre-line' }}>
                    • Kulaklığın sol gövdesinde bulunan fiziksel <strong style={{ color: 'var(--secondary)', fontWeight: '700' }}>ANC tuşu</strong>, ses modları arasında geçiş yapmanızı sağlar.
                    • Tuşa her basışınızda sırasıyla: <strong style={{ color: 'var(--secondary)', fontWeight: '700' }}>Aktif Gürültü Engelleme (ANC)</strong> (dış sesleri filtreler), <strong style={{ color: 'var(--secondary)', fontWeight: '700' }}>Farkındalık Modu (Şeffaf)</strong> (çevredeki sesleri ve konuşmaları duymanızı sağlar) ve <strong style={{ color: 'var(--secondary)', fontWeight: '700' }}>Kapalı</strong> modları arasında geçiş yapılır.
                  </div>

                  <div style={{ fontFamily: 'var(--font-inter)', fontSize: '14px', fontWeight: '700', color: 'var(--secondary)', marginTop: '12px', marginBottom: '4px' }}>3. Akıllı Dokunmatik Kontroller (Sağ Kulaklık Kapağı)</div>
                  <div style={{ fontFamily: 'var(--font-inter)', fontSize: '13px', color: '#6B7280', lineHeight: '18px', marginBottom: '8px', whiteSpace: 'pre-line' }}>
                    Sağ kulaklık kapağının dış yüzeyi hassas bir dokunmatik kontrol alanıdır:
                    • <strong style={{ color: 'var(--secondary)', fontWeight: '600' }}>Ses Ayarı:</strong> Sesi artırmak için parmağınızı yukarı, azaltmak için aşağı kaydırın.
                    • <strong style={{ color: 'var(--secondary)', fontWeight: '600' }}>Şarkı Değiştirme:</strong> Sonraki şarkı için parmağınızı ileri (öne), önceki şarkı için geri (arkaya) kaydırın.
                    • <strong style={{ color: 'var(--secondary)', fontWeight: '600' }}>Oynat/Durdur & Arama:</strong> Müziği durdurmak/oynatmak ya da gelen aramayı cevaplamak/sonlandırmak için iki kez hızlıca dokunun.
                    • <strong style={{ color: 'var(--secondary)', fontWeight: '600' }}>Sesli Asistan & Arama Reddetme:</strong> Dokunmatik alana 2 saniye boyunca basılı tutun.
                  </div>

                  <div style={{ fontFamily: 'var(--font-inter)', fontSize: '14px', fontWeight: '700', color: 'var(--secondary)', marginTop: '12px', marginBottom: '4px' }}>4. Akıllı Aşınma Algılama ve Şarj Etme</div>
                  <div style={{ fontFamily: 'var(--font-inter)', fontSize: '13px', color: '#6B7280', lineHeight: '18px', marginBottom: '8px', whiteSpace: 'pre-line' }}>
                    • <strong style={{ color: 'var(--secondary)', fontWeight: '700' }}>Akıllı Algılama:</strong> Kulaklığı kafanızdan çıkardığınızda müzik otomatik olarak duraklar, geri taktığınızda kaldığı yerden devam eder.
                    • <strong style={{ color: 'var(--secondary)', fontWeight: '700' }}>Şarj Etme:</strong> Sağ kulaklığın alt kısmında bulunan USB-C portunu kullanarak kulaklığı şarj edin. Hızlı şarj teknolojisi sayesinde 10 dakikalık şarjla 5 saat civarında kullanım elde edebilirsiniz. LED göstergesi Yeşil yandığında şarj tamamlanmıştır.
                  </div>

                  <div style={{ fontFamily: 'var(--font-inter)', fontSize: '14px', fontWeight: '700', color: 'var(--secondary)', marginTop: '12px', marginBottom: '4px' }}>5. Sıfırlama (Reset)</div>
                  <div style={{ fontFamily: 'var(--font-inter)', fontSize: '13px', color: '#6B7280', lineHeight: '18px', marginBottom: '8px', whiteSpace: 'pre-line' }}>
                    Bağlantı veya eşleşme sorunları durumunda kulaklığı sıfırlamak için:
                    • Cihaz açık durumdayken, Güç tuşuna LED göstergesi kırmızı renkte yanıp sönene kadar yaklaşık 10-15 saniye boyunca kesintisiz basılı tutun.
                    • Kulaklık sıfırlanıp yeniden başlayacaktır. Cihazınızdaki eski "{deviceName}" Bluetooth kaydını silip yeniden eşleştirme yapabilirsiniz.
                  </div>
                </ScrollContainer>

                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  style={{
                    marginTop: '15px',
                    backgroundColor: 'var(--primary)',
                    borderRadius: '16px',
                    padding: '14px 0',
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-inter)',
                    fontSize: '16px',
                    fontWeight: '600',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'center',
                    flexShrink: 0
                  }}
                >
                  Kapat
                </button>
              </div>
            )}

            {/* HAKKINDA */}
            {activeModal === 'about' && (
              <div>
                <h3 style={{ margin: '0 0 6px 0', fontFamily: 'var(--font-inter)', fontSize: '20px', fontWeight: '700', color: 'var(--secondary)' }}>Cihaz Hakkında</h3>
                <p style={{ margin: '0 0 20px 0', fontFamily: 'var(--font-inter)', fontSize: '13px', color: 'var(--text-light)' }}>Sistem ve kulaklık donanım bilgileri.</p>

                <div style={{ backgroundColor: '#F9FAFB', borderRadius: '16px', padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px', border: '1px solid #E5E7EB' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #F3F4F6', paddingBottom: '6px' }}>
                    <span style={{ fontSize: '11px', fontWeight: '500', color: '#6B7280' }}>Uygulama Sürümü:</span>
                    <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--secondary)' }}>v1.0.42</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #F3F4F6', paddingBottom: '6px' }}>
                    <span style={{ fontSize: '11px', fontWeight: '500', color: '#6B7280' }}>Kulaklık Modeli:</span>
                    <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--secondary)' }}>DualWave Pro X</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #F3F4F6', paddingBottom: '6px' }}>
                    <span style={{ fontSize: '11px', fontWeight: '500', color: '#6B7280' }}>Seri Numarası:</span>
                    <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--secondary)' }}>SN: DW-2026-X8829</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #F3F4F6', paddingBottom: '6px' }}>
                    <span style={{ fontSize: '11px', fontWeight: '500', color: '#6B7280' }}>Mikroyazılım Sürümü:</span>
                    <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--secondary)' }}>v2.3.9</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #F3F4F6', paddingBottom: '6px' }}>
                    <span style={{ fontSize: '11px', fontWeight: '500', color: '#6B7280' }}>Bluetooth:</span>
                    <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--secondary)' }}>BLE 5.3</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '11px', fontWeight: '500', color: '#6B7280' }}>Donanım Revizyonu:</span>
                    <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--secondary)' }}>REV B.2</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  style={{
                    width: '100%',
                    backgroundColor: 'var(--primary)',
                    borderRadius: '16px',
                    padding: '14px 0',
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-inter)',
                    fontSize: '16px',
                    fontWeight: '600',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'center'
                  }}
                >
                  Tamam
                </button>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}

import React from 'react';
import { useDevice } from '../context/DeviceContext';
import { FaChevronLeft } from 'react-icons/fa6';
import ScrollContainer from '../components/ScrollContainer';

export default function KVKKScreen() {
  const { goBack } = useDevice();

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
          paddingTop: '30px',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '20px',
            marginTop: '36px',
          }}
        >
          <button
            type="button"
            onClick={goBack}
            style={{
              width: '36px',
              height: '36px',
              backgroundColor: 'transparent',
              border: '1px solid var(--secondary)',
              borderRadius: '8px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
              color: 'var(--secondary)',
              marginRight: '24px'
            }}
          >
            <FaChevronLeft size={12} />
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
            KVKK
          </h1>
        </div>

        {/* Scrollable Container */}
        <ScrollContainer style={{ paddingBottom: '40px' }}>
          <style>
            {`
              .no-scrollbar::-webkit-scrollbar {
                display: none;
              }
            `}
          </style>

          {/* KVKK Card */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.03)',
              padding: '24px',
              width: '300px',
              margin: '10px auto 20px auto',
              boxSizing: 'border-box',
              textAlign: 'left'
            }}
          >
            <p style={{ fontFamily: 'var(--font-inter)', color: '#4B5563', fontSize: '13px', lineHeight: '20px', marginBottom: '16px' }}>
              Kişisel verilerinizin korunması bizim için önemlidir. Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında aydınlatma yükümlülüğümüzün yerine getirilmesi amacıyla hazırlanmıştır.
            </p>
            <p style={{ fontFamily: 'var(--font-inter)', color: '#4B5563', fontSize: '13px', lineHeight: '20px', marginBottom: '16px' }}>
              Uygulamamızı kullanırken sağladığınız ad, soyad, e-posta, telefon numarası gibi kişisel verileriniz, yalnızca size daha iyi hizmet sunabilmek, hesap güvenliğinizi sağlamak ve gerekli iletişim süreçlerini yürütmek amacıyla işlenmektedir.
            </p>
            <p style={{ fontFamily: 'var(--font-inter)', color: '#4B5563', fontSize: '13px', lineHeight: '20px', marginBottom: '16px' }}>
              Verileriniz, yasal zorunluluklar dışında üçüncü şahıslarla paylaşılmamakta olup, sunucularımızda yüksek güvenlik standartlarıyla korunmaktadır.
            </p>
            <p style={{ fontFamily: 'var(--font-inter)', color: '#4B5563', fontSize: '13px', lineHeight: '20px', marginBottom: '0' }}>
              Kanun kapsamındaki haklarınızı kullanmak ve verilerinizin işlenmesiyle ilgili detaylı bilgi almak için dilediğiniz zaman bizimle iletişime geçebilirsiniz.
            </p>
          </div>
        </ScrollContainer>
      </div>
    </div>
  );
}

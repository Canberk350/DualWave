import React, { useState } from 'react';
import { useDevice } from '../context/DeviceContext';
import { FaChevronLeft } from 'react-icons/fa6';

export default function ForgotPasswordScreen() {
  const { navigate, goBack } = useDevice();
  const [email, setEmail] = useState('');
  const [isPressed, setIsPressed] = useState(false);

  const handleContinue = (e) => {
    e.preventDefault();
    navigate('Login');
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
          paddingTop: '30px',
        }}
      >
        {/* Header Back Button */}
        <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center' }}>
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
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {/* Title */}
          <h1
            style={{
              marginTop: '80px',
              fontFamily: 'var(--font-inter)',
              fontSize: '30px',
              fontWeight: '400',
              color: 'var(--secondary)',
              lineHeight: '36px',
              textAlign: 'center',
              margin: '80px 0 10px 0'
            }}
          >
            Şifremi Unuttum
          </h1>

          {/* Description */}
          <p
            style={{
              marginTop: '10px',
              fontFamily: 'var(--font-inter)',
              fontSize: '18px',
              fontWeight: '400',
              color: '#667085',
              lineHeight: '24px',
              textAlign: 'center',
              padding: '0 20px',
              marginBottom: '30px'
            }}
          >
            Kayıtlı eposta adresini gir
          </p>

          <form onSubmit={handleContinue} style={{ width: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {/* Email Input */}
            <div style={{ width: '100%', marginBottom: '20px' }}>
              <input
                type="email"
                placeholder="E-posta"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: '100%',
                  height: '55px',
                  backgroundColor: 'var(--glass-bg)',
                  border: '1px solid #E1E6F0',
                  borderRadius: '16px',
                  paddingLeft: '16px',
                  paddingRight: '16px',
                  fontSize: '15px',
                  fontFamily: 'var(--font-inter)',
                  color: 'var(--secondary)',
                  outline: 'none',
                }}
              />
            </div>

            {/* Action Button */}
            <div style={{ width: '100%', marginTop: '20px' }}>
              <button
                type="submit"
                onMouseDown={() => setIsPressed(true)}
                onMouseUp={() => setIsPressed(false)}
                onMouseLeave={() => setIsPressed(false)}
                style={{
                  width: '100%',
                  height: '55px',
                  borderRadius: '16px',
                  border: 'none',
                  fontSize: '20px',
                  fontFamily: 'var(--font-inter)',
                  fontWeight: '400',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  backgroundColor: isPressed ? 'var(--primary-hover)' : 'var(--primary)',
                  boxShadow: isPressed 
                    ? '0px 10px 24px rgba(60, 242, 210, 0.25)' 
                    : '0px 6px 16px rgba(91, 117, 225, 0.22)',
                }}
              >
                Devam Et
              </button>
            </div>
          </form>

          {/* Back to Login Link */}
          <button
            type="button"
            onClick={() => navigate('Login')}
            style={{
              marginTop: '27px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'var(--font-inter)',
              fontSize: '18px',
              fontWeight: '400',
              color: 'var(--primary)',
              lineHeight: '24px',
              textAlign: 'center',
            }}
          >
            Giriş Yap'a Geri Dön
          </button>
        </div>

      </div>
    </div>
  );
}
